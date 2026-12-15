import { NextRequest, NextResponse } from "next/server";
import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import zlib from "node:zlib";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 10_000;
const MAX_BYTES = 5 * 1024 * 1024;

/* ---------- SSRF protection ---------- */

function isPrivateV4(ip: string) {
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) || // CGNAT
    (a === 169 && b === 254) || // link-local / cloud metadata
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0) ||
    (a === 198 && (b === 18 || b === 19)) ||
    a >= 224 // multicast + reserved
  );
}

function isPrivateIp(ip: string) {
  if (net.isIPv4(ip)) return isPrivateV4(ip);
  if (net.isIPv6(ip)) {
    const l = ip.toLowerCase();
    if (l === "::" || l === "::1") return true;
    if (l.startsWith("fc") || l.startsWith("fd")) return true; // unique local
    if (/^fe[89ab]/.test(l)) return true; // link-local
    if (l.startsWith("ff")) return true; // multicast
    if (l.startsWith("2001:db8")) return true; // documentation
    const mapped = l.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return isPrivateV4(mapped[1]);
    if (l.startsWith("::ffff:")) return true; // hex-form mapped: refuse
    return false;
  }
  return true;
}

/**
 * DNS lookup used for the actual connection. Validating here (rather than in a
 * separate earlier lookup) means the address we check is the address we use,
 * which closes the DNS-rebinding gap.
 */
const safeLookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (err, addresses) => {
    if (err) return callback(err, "", 4);
    const list = (addresses as dns.LookupAddress[]) ?? [];
    const ok = list.find((a) => !isPrivateIp(a.address));
    if (!ok || list.some((a) => isPrivateIp(a.address))) {
      return callback(new Error("BLOCKED_ADDRESS"), "", 4);
    }
    if ((options as { all?: boolean }).all) {
      return callback(null, list, 4);
    }
    callback(null, ok.address, ok.family);
  });
};

/* ---------- rate limiting (per instance, best effort) ---------- */

const hits = new Map<string, number[]>();
function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 10) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

/* ---------- one HTTP request with timings ---------- */

type Hop = {
  status: number;
  headers: http.IncomingHttpHeaders;
  httpVersion: string;
  dnsMs: number;
  connectMs: number;
  tlsMs: number;
  ttfbMs: number;
  totalMs: number;
  transferBytes: number;
  body: Buffer;
  truncated: boolean;
};

function requestOnce(target: URL): Promise<Hop> {
  return new Promise((resolve, reject) => {
    const lib = target.protocol === "https:" ? https : http;
    const t0 = performance.now();
    let tLookup = 0;
    let tConnect = 0;
    let tSecure = 0;
    let settled = false;

    const req = lib.request(
      target,
      {
        method: "GET",
        lookup: safeLookup,
        agent: false, // fresh connection each time so DNS/TCP/TLS timings are real
        timeout: TIMEOUT_MS,
        headers: {
          "user-agent": "DevToolboxSpeedTest/1.0 (+https://github.com/Saboorulhaq/DevToolBox)",
          accept: "text/html,application/xhtml+xml,*/*;q=0.8",
          "accept-encoding": "gzip, deflate, br",
        },
      },
      (res) => {
        const tFirst = performance.now();
        const chunks: Buffer[] = [];
        let size = 0;
        let truncated = false;
        res.on("data", (c: Buffer) => {
          size += c.length;
          if (size > MAX_BYTES) {
            truncated = true;
            req.destroy();
            return;
          }
          chunks.push(c);
        });
        const finish = () => {
          if (settled) return;
          settled = true;
          resolve({
            status: res.statusCode ?? 0,
            headers: res.headers,
            httpVersion: res.httpVersion,
            dnsMs: tLookup ? tLookup - t0 : 0,
            connectMs: tConnect && tLookup ? tConnect - tLookup : 0,
            tlsMs: tSecure && tConnect ? tSecure - tConnect : 0,
            ttfbMs: tFirst - t0,
            totalMs: performance.now() - t0,
            transferBytes: size,
            body: Buffer.concat(chunks),
            truncated,
          });
        };
        res.on("end", finish);
        res.on("close", finish);
        res.on("error", (e) => {
          if (!settled) {
            settled = true;
            reject(e);
          }
        });
      },
    );

    req.on("socket", (socket) => {
      socket.once("lookup", () => (tLookup = performance.now()));
      socket.once("connect", () => (tConnect = performance.now()));
      socket.once("secureConnect", () => (tSecure = performance.now()));
    });
    req.on("timeout", () => req.destroy(new Error("TIMEOUT")));
    req.on("error", (e) => {
      if (!settled) {
        settled = true;
        reject(e);
      }
    });
    req.end();
  });
}

function decode(body: Buffer, encoding: string | undefined): Buffer {
  const opts = { maxOutputLength: 20 * 1024 * 1024 };
  try {
    switch ((encoding ?? "").toLowerCase()) {
      case "gzip":
      case "x-gzip":
        return zlib.gunzipSync(body, opts);
      case "deflate":
        return zlib.inflateSync(body, opts);
      case "br":
        return zlib.brotliDecompressSync(body, opts);
      default:
        return body;
    }
  } catch {
    return body;
  }
}

function pick(h: http.IncomingHttpHeaders, name: string) {
  const v = h[name];
  return Array.isArray(v) ? v.join(", ") : (v ?? null);
}

/* ---------- handler ---------- */

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many tests. Please wait a minute and try again." }, { status: 429 });
  }

  let raw = (request.nextUrl.searchParams.get("url") ?? "").trim();
  if (!raw) return NextResponse.json({ error: "Enter a URL to test." }, { status: 400 });
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) && !/^https?:\/\//i.test(raw)) {
    return NextResponse.json({ error: "Only http and https URLs can be tested." }, { status: 400 });
  }
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;

  let current: URL;
  try {
    current = new URL(raw);
  } catch {
    return NextResponse.json({ error: "That does not look like a valid URL." }, { status: 400 });
  }

  const redirects: { url: string; status: number }[] = [];
  const started = performance.now();

  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      if (!/^https?:$/.test(current.protocol)) {
        return NextResponse.json({ error: "Only http and https URLs can be tested." }, { status: 400 });
      }
      if (current.username || current.password) {
        return NextResponse.json({ error: "URLs with credentials are not allowed." }, { status: 400 });
      }
      if (current.port && !["80", "443", "8080", "8443"].includes(current.port)) {
        return NextResponse.json({ error: "Only ports 80, 443, 8080 and 8443 can be tested." }, { status: 400 });
      }
      if (net.isIP(current.hostname.replace(/^\[|\]$/g, "")) && isPrivateIp(current.hostname.replace(/^\[|\]$/g, ""))) {
        return NextResponse.json({ error: "That address is not allowed." }, { status: 400 });
      }

      const r = await requestOnce(current);
      const location = pick(r.headers, "location");

      if (r.status >= 300 && r.status < 400 && location) {
        redirects.push({ url: current.toString(), status: r.status });
        if (hop === MAX_REDIRECTS) {
          return NextResponse.json({ error: "Too many redirects." }, { status: 400 });
        }
        current = new URL(location, current);
        continue;
      }

      const encoding = pick(r.headers, "content-encoding") ?? undefined;
      const decoded = decode(r.body, encoding);
      const contentType = pick(r.headers, "content-type") ?? "";
      const isHtml = /html/i.test(contentType);
      const html = isHtml ? decoded.subarray(0, 1_500_000).toString("utf8") : "";

      const count = (re: RegExp) => (html.match(re) ?? []).length;

      return NextResponse.json({
        finalUrl: current.toString(),
        redirects,
        status: r.status,
        httpVersion: r.httpVersion,
        timings: {
          dnsMs: Math.round(r.dnsMs),
          connectMs: Math.round(r.connectMs),
          tlsMs: Math.round(r.tlsMs),
          ttfbMs: Math.round(r.ttfbMs),
          downloadMs: Math.round(r.totalMs - r.ttfbMs),
          totalMs: Math.round(r.totalMs),
          withRedirectsMs: Math.round(performance.now() - started),
        },
        sizes: {
          transferBytes: r.transferBytes,
          contentBytes: decoded.length,
          truncated: r.truncated,
        },
        headers: {
          server: pick(r.headers, "server"),
          contentType: contentType || null,
          contentEncoding: encoding ?? null,
          cacheControl: pick(r.headers, "cache-control"),
          expires: pick(r.headers, "expires"),
          etag: pick(r.headers, "etag"),
          lastModified: pick(r.headers, "last-modified"),
          hsts: pick(r.headers, "strict-transport-security"),
        },
        page: isHtml
          ? {
              title: (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/\s+/g, " ").trim().slice(0, 200),
              scripts: count(/<script\b[^>]*\bsrc=/gi),
              inlineScripts: count(/<script\b(?![^>]*\bsrc=)[^>]*>/gi),
              stylesheets: count(/<link\b[^>]*rel=["']?stylesheet/gi),
              images: count(/<img\b/gi),
              lazyImages: count(/<img\b[^>]*\bloading=["']?lazy/gi),
            }
          : null,
      });
    }
    return NextResponse.json({ error: "Too many redirects." }, { status: 400 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    const code = (e as NodeJS.ErrnoException)?.code;
    if (msg === "BLOCKED_ADDRESS") return NextResponse.json({ error: "That address is not allowed." }, { status: 400 });
    if (msg === "TIMEOUT") return NextResponse.json({ error: "The site did not respond within 10 seconds." }, { status: 504 });
    if (code === "ENOTFOUND" || code === "EAI_AGAIN") return NextResponse.json({ error: "Could not find that domain." }, { status: 502 });
    if (code === "ECONNREFUSED") return NextResponse.json({ error: "The connection was refused." }, { status: 502 });
    if (code && String(code).startsWith("ERR_TLS") || code === "CERT_HAS_EXPIRED" || code === "DEPTH_ZERO_SELF_SIGNED_CERT") {
      return NextResponse.json({ error: "The site's HTTPS certificate is invalid." }, { status: 502 });
    }
    return NextResponse.json({ error: "Could not test that site." }, { status: 502 });
  }
}
