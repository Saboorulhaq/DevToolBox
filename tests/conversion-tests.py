"""
End-to-end tests for the Conversion tools.

Usage (site must already be running, e.g. `npm run build && npm start -- -p 3111`):
    pip install playwright && playwright install chromium
    python3 tests/conversion-tests.py [base_url]   (run from the project root)

Every test opens the real tool page in Chromium, types an input, presses
Convert and checks the output on screen.
"""
import json, re, sys, xml.etree.ElementTree as ET
from html.parser import HTMLParser
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3111").rstrip("/")
results = []          # (status, group, name, detail)


def record(ok, group, name, detail="", limit=False):
    """limit=True marks a documented design limit: reported as LIMIT, not FAIL."""
    results.append(("PASS" if ok else ("LIMIT" if limit else "FAIL"), group, name, detail))


# ---------------------------------------------------------------- helpers
class Cells(HTMLParser):
    """Collects <th>/<td> text per <tr> from an HTML table."""
    def __init__(self):
        super().__init__(); self.rows = []; self._cell = None
    def handle_starttag(self, t, a):
        if t == "tr": self.rows.append([])
        if t in ("th", "td"): self._cell = ""
    def handle_endtag(self, t):
        if t in ("th", "td"): self.rows[-1].append(self._cell); self._cell = None
    def handle_data(self, d):
        if self._cell is not None: self._cell += d


def table_rows(html):
    p = Cells(); p.feed(html); return p.rows


def xml_records(xml):
    root = ET.fromstring(xml)
    return [{c.tag: (c.text or "") for c in row} for row in root]


def run(page, slug, text, selects=None):
    """Open the tool, type text, press Convert -> (output, error)."""
    page.goto(f"{BASE}/tools/conversion/{slug}", wait_until="networkidle")
    page.fill("textarea.conversion-input", text)
    for i, v in enumerate(selects or []):
        page.locator("select").nth(i).select_option(v)
    page.click("button.primary:has-text('Convert')")
    page.wait_for_timeout(60)
    out = page.locator("pre.conversion-output")
    err = page.locator("p.error")
    return (out.inner_text() if out.count() else None,
            err.inner_text() if err.count() else None)


def case(page, group, slug, name, text, check, selects=None, limit=False):
    """check(out) -> truthy when correct. Exceptions count as failures."""
    try:
        out, err = run(page, slug, text, selects)
        ok = err is None and out is not None and bool(check(out))
        detail = "" if ok else f"output={out!r} error={err!r}"
    except Exception as e:                                   # noqa: BLE001
        ok, detail = False, f"{type(e).__name__}: {str(e)[:120]}"
    record(ok, group, f"{slug}: {name}", detail, limit)


def rejects(page, group, slug, name, text, selects=None):
    """The tool must show an error and no result for this input."""
    try:
        out, err = run(page, slug, text, selects)
        ok = err is not None and out is None
        detail = "" if ok else f"expected an error; got output={out!r}"
    except Exception as e:                                   # noqa: BLE001
        ok, detail = False, f"{type(e).__name__}: {str(e)[:120]}"
    record(ok, group, f"{slug}: {name}", detail)


# ---------------------------------------------------------------- slugs
src = open("app/lib/conversion-tools.ts").read()
SLUGS = re.findall(r'"slug":\s*"([^"]+)"', src)

CSV = 'name,age,city\nAlice,30,"New York, NY"\nBob,25,"He said ""hi"""\n'
CSV_ROWS = [["name", "age", "city"], ["Alice", "30", "New York, NY"], ["Bob", "25", 'He said "hi"']]
CSV_RECORDS = [{"name": "Alice", "age": "30", "city": "New York, NY"},
               {"name": "Bob", "age": "25", "city": 'He said "hi"'}]
XML = ("<people><person><name>Alice</name><age>30</age></person>"
       "<person><name>Bob &amp; Co</name><age>25</age></person></people>")
XML_RECORDS = [{"name": "Alice", "age": "30"}, {"name": "Bob & Co", "age": "25"}]
JSON_ARR = '[{"a":1,"b":"x,y"},{"a":2,"c":true}]'

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1280, "height": 800})
    ctx.grant_permissions(["clipboard-read", "clipboard-write"])
    page = ctx.new_page()
    console_errors = []
    page.on("pageerror", lambda e: console_errors.append(str(e)))
    page.on("console", lambda m: console_errors.append(m.text[:100]) if m.type == "error" else None)

    # ===== 1. every page loads and shows a working tool =====
    G = "1 Pages"
    for slug in SLUGS:
        console_errors.clear()
        resp = page.goto(f"{BASE}/tools/conversion/{slug}", wait_until="networkidle")
        h1 = page.locator("h1").inner_text() if page.locator("h1").count() else ""
        title = page.title()
        ok = resp.status == 200 and bool(h1) and title == f"{h1} Online"
        ok = ok and page.locator("textarea.conversion-input").count() == 1 \
                and page.locator("button.primary").count() == 1 and not console_errors
        record(ok, G, slug, f"status={resp.status} h1={h1!r} title={title!r} errors={console_errors[:1]}" if not ok else "")

    # ===== 2. Data tools =====
    G = "2 Data"
    case(page, G, "csv-to-json-converter", "quotes, commas, doubled quotes", CSV,
         lambda o: json.loads(o) == CSV_RECORDS)
    case(page, G, "csv-to-json-converter", "Windows line endings (CRLF)", CSV.replace("\n", "\r\n"),
         lambda o: json.loads(o) == CSV_RECORDS)
    case(page, G, "csv-to-json-converter", "quoted value containing a line break", 'a,b\n"line1\nline2",x',
         lambda o: json.loads(o) == [{"a": "line1\nline2", "b": "x"}])
    case(page, G, "csv-to-json-converter", "empty cells and short rows", "a,b,c\n1,,3\n4",
         lambda o: json.loads(o) == [{"a": "1", "b": "", "c": "3"}, {"a": "4", "b": "", "c": ""}])
    case(page, G, "csv-to-json-converter", "unicode", "n\nÉmile 日本 😀", lambda o: json.loads(o) == [{"n": "Émile 日本 😀"}])
    case(page, G, "csv-to-tsv-converter", "tabs out, quotes kept", CSV,
         lambda o: o.split("\n") == ["name\tage\tcity", "Alice\t30\tNew York, NY", 'Bob\t25\t"He said ""hi"""'])
    case(page, G, "csv-to-html-converter", "table cells", CSV, lambda o: table_rows(o) == CSV_ROWS)
    case(page, G, "csv-to-html-converter", "HTML is escaped", "x\n<script>alert(1)</script>",
         lambda o: "<script>" not in o and "&lt;script&gt;" in o)
    case(page, G, "csv-to-xml-converter", "valid XML with the right data", CSV, lambda o: xml_records(o) == CSV_RECORDS)
    case(page, G, "csv-to-xml-converter", "header with a space", "first name\nAnn", lambda o: xml_records(o) == [{"first_name": "Ann"}])
    case(page, G, "csv-to-xml-converter", "header starting with a digit stays valid XML", "1st,2nd\na,b",
         lambda o: ET.fromstring(o) is not None)
    case(page, G, "csv-to-xml-converter", "special characters escaped", "t\nA & B <c>", lambda o: xml_records(o) == [{"t": "A & B <c>"}])

    case(page, G, "json-to-csv-converter", "union of keys, quoting", JSON_ARR,
         lambda o: o.split("\n") == ["a,b,c", '1,"x,y",', "2,,true"])
    case(page, G, "json-to-csv-converter", "nested value kept as JSON", '[{"a":{"b":1}}]',
         lambda o: o.split("\n") == ["a", '"{""b"":1}"'])
    case(page, G, "json-to-csv-converter", "null becomes an empty cell", '[{"a":null,"b":1}]',
         lambda o: o.split("\n") == ["a,b", ",1"])
    case(page, G, "json-to-csv-converter", "a single object is accepted", '{"a":1,"b":2}',
         lambda o: o.split("\n") == ["a,b", "1,2"], limit=True)
    case(page, G, "json-to-tsv-converter", "tab separated", JSON_ARR,
         lambda o: o.split("\n") == ["a\tb\tc", "1\tx,y\t", "2\t\ttrue"])
    case(page, G, "json-to-html-converter", "table cells", JSON_ARR,
         lambda o: table_rows(o) == [["a", "b", "c"], ["1", "x,y", ""], ["2", "", "true"]])
    case(page, G, "json-to-html-converter", "nested value is readable (not [object Object])", '[{"a":{"b":1}}]',
         lambda o: "[object Object]" not in o)
    case(page, G, "json-to-xml-converter", "single object -> valid XML", '{"name":"A","n":{"k":1}}',
         lambda o: ET.fromstring(o).find("name").text == "A" and ET.fromstring(o).find("n/k").text == "1")
    case(page, G, "json-to-xml-converter", "top-level array -> ONE valid XML document", '[{"a":1},{"a":2}]',
         lambda o: ET.fromstring(o) is not None)
    case(page, G, "json-to-xml-converter", "array inside an object keeps its key name", '{"tags":["x","y"]}',
         lambda o: ET.fromstring(o).find("tags") is not None)

    case(page, G, "xml-to-json-converter", "records", XML, lambda o: json.loads(o) == XML_RECORDS)
    case(page, G, "xml-to-csv-converter", "records, entities decoded", XML,
         lambda o: o.split("\n") == ["name,age", "Alice,30", "Bob & Co,25"])
    case(page, G, "xml-to-tsv-converter", "records", XML, lambda o: o.split("\n") == ["name\tage", "Alice\t30", "Bob & Co\t25"])
    case(page, G, "xml-to-html-converter", "table cells", XML,
         lambda o: table_rows(o) == [["name", "age"], ["Alice", "30"], ["Bob & Co", "25"]])
    case(page, G, "xml-to-csv-converter", "XML declaration at the top", '<?xml version="1.0"?>' + XML,
         lambda o: o.split("\n")[0] == "name,age")
    case(page, G, "xml-to-csv-converter", "attributes are not silently lost", '<r><row id="7"><n>A</n></row></r>',
         lambda o: "7" in o, limit=True)
    case(page, G, "xml-to-json-converter", "flat config file gives data, not empty rows", "<config><name>x</name><port>80</port></config>",
         lambda o: "x" in o and "80" in o)
    case(page, G, "xml-to-json-converter", "list of leaf elements -> one row each", "<list><item>a</item><item>b</item></list>",
         lambda o: json.loads(o) == [{"item": "a"}, {"item": "b"}])
    case(page, G, "xml-to-csv-converter", "flat record -> header + one row", "<config><name>x</name><port>80</port></config>",
         lambda o: o.split("\n") == ["name,port", "x,80"])
    case(page, G, "json-to-xml-converter", "array of objects wrapped in root/item", '[{"a":1},{"a":2}]',
         lambda o: xml_records(o) == [{"a": "1"}, {"a": "2"}])
    case(page, G, "json-to-xml-converter", "key that is not a valid XML name", '{"1st key":"v"}',
         lambda o: ET.fromstring(o)[0].text == "v")
    for s in ("xml-to-json-converter", "xml-to-csv-converter", "xml-to-tsv-converter", "xml-to-html-converter"):
        rejects(page, G, s, "invalid XML shows an error", "<a><b></a>")
    for s in ("json-to-csv-converter", "json-to-tsv-converter", "json-to-html-converter", "json-to-xml-converter"):
        rejects(page, G, s, "invalid JSON shows an error", "{not json")
    # Convert Files (auto-detect)
    case(page, G, "convert-files", "CSV text -> JSON", CSV, lambda o: json.loads(o) == CSV_RECORDS)
    case(page, G, "convert-files", "JSON text -> CSV", JSON_ARR, lambda o: o.split("\n")[0] == "a,b,c")
    case(page, G, "convert-files", "XML text -> JSON", XML, lambda o: json.loads(o) == XML_RECORDS)

    # file upload on Convert Files
    for fname, body, check in [("data.csv", CSV, lambda o: json.loads(o) == CSV_RECORDS),
                               ("data.json", JSON_ARR, lambda o: o.split("\n")[0] == "a,b,c"),
                               ("data.xml", XML, lambda o: json.loads(o) == XML_RECORDS)]:
        try:
            page.goto(f"{BASE}/tools/conversion/convert-files", wait_until="networkidle")
            page.set_input_files("input[type=file]", {"name": fname, "mimeType": "text/plain", "buffer": body.encode()})
            page.wait_for_selector("pre.conversion-output", timeout=3000)
            out = page.locator("pre.conversion-output").inner_text()
            record(bool(check(out)), G, f"convert-files: upload {fname}", "" if check(out) else f"output={out!r}")
        except Exception as e:                               # noqa: BLE001
            record(False, G, f"convert-files: upload {fname}", f"{type(e).__name__}: {str(e)[:100]}")

    # ===== 3. Number tools =====
    G = "3 Numbers"
    num = [
        ("binary-to-decimal-converter", "1010", "10"), ("binary-to-decimal-converter", "-101", "-5"),
        ("binary-to-decimal-converter", "1010_1010", "170"), ("binary-to-hex-converter", "11111111", "FF"),
        ("binary-to-octal-converter", "1000", "10"), ("decimal-to-binary-converter", "10", "1010"),
        ("decimal-to-hex-converter", "255", "FF"), ("decimal-to-octal-converter", "8", "10"),
        ("hex-to-binary-converter", "F", "1111"), ("hex-to-decimal-converter", "ff", "255"),
        ("hex-to-decimal-converter", "FF", "255"), ("hex-to-octal-converter", "FF", "377"),
        ("octal-to-binary-converter", "7", "111"), ("octal-to-decimal-converter", "10", "8"),
        ("octal-to-hex-converter", "377", "FF"), ("binary-converter", "1010", "10"),
        ("decimal-to-binary-converter", "18446744073709551616", "1" + "0" * 64),     # beyond 64-bit
        ("hex-to-decimal-converter", "0", "0"), ("decimal-to-hex-converter", "  255  ", "FF"),
    ]
    for slug, inp, exp in num:
        case(page, G, slug, f"{inp!r} -> {exp!r}"[:60], inp, lambda o, e=exp: o.strip() == e)
    case(page, G, "hex-to-decimal-converter", "0xFF prefix is accepted", "0xFF", lambda o: o.strip() == "255", limit=True)
    case(page, G, "decimal-to-binary-converter", "negative zero shows 0, not -0", "-0", lambda o: o.strip() == "0")
    for slug, bad in [("binary-to-decimal-converter", "102"), ("octal-to-decimal-converter", "8"),
                      ("decimal-to-hex-converter", "12.5"), ("hex-to-decimal-converter", "xyz"),
                      ("decimal-to-binary-converter", "abc"), ("binary-to-hex-converter", "")]:
        rejects(page, G, slug, f"rejects {bad!r}", bad)
    case(page, G, "unit-converter", "1 m -> ft", "1", lambda o: o.strip() == "1 m = 3.2808399 ft")
    case(page, G, "unit-converter", "10 km -> mile", "10", lambda o: o.strip() == "10 km = 6.21371192 mile", selects=["km", "mile"])
    case(page, G, "unit-converter", "12 inch -> ft", "12", lambda o: o.strip() == "12 inch = 1 ft", selects=["inch", "ft"])
    case(page, G, "unit-converter", "negative number", "-5", lambda o: o.strip().startswith("-5 m = -16.40419948"))
    rejects(page, G, "unit-converter", "rejects text", "abc")
    case(page, G, "data-size-converter", "1024 bytes", "1024",
         lambda o: o.split("\n")[:3] == ["Bytes: 1,024", "KB: 1", "MB: 0.000977"])
    rejects(page, G, "data-size-converter", "rejects negative", "-1")

    # ===== 4. String tools =====
    G = "4 Strings"
    case(page, G, "string-to-binary-converter", "Hi", "Hi", lambda o: o == "01001000 01101001")
    case(page, G, "string-to-binary-converter", "unicode é = 2 bytes", "é", lambda o: o == "11000011 10101001")
    case(page, G, "string-to-hex-converter", "Hi", "Hi", lambda o: o == "48 69")
    case(page, G, "string-to-hex-converter", "emoji", "😀", lambda o: o == "f0 9f 98 80")
    case(page, G, "binary-to-string-converter", "Hi", "01001000 01101001", lambda o: o == "Hi")
    case(page, G, "binary-to-string-converter", "round trip unicode", "11000011 10101001", lambda o: o == "é")
    case(page, G, "binary-to-string-converter", "binary with no spaces (8-bit groups)", "0100100001101001", lambda o: o == "Hi", limit=True)
    rejects(page, G, "binary-to-string-converter", "rejects non-binary", "01001002")
    case(page, G, "hex-to-string-converter", "48 69", "48 69", lambda o: o == "Hi")
    case(page, G, "hex-to-string-converter", "0x48,0x69", "0x48,0x69", lambda o: o == "Hi")
    case(page, G, "hex-to-string-converter", "no separators", "4869", lambda o: o == "Hi")
    rejects(page, G, "hex-to-string-converter", "rejects odd digits", "486")
    rejects(page, G, "hex-to-string-converter", "rejects non-hex", "zz")
    case(page, G, "html-entities-escape", "all five characters", "<a href=\"x\">&'</a>",
         lambda o: o == "&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;")
    case(page, G, "xml-entities-escape", "apostrophe as &apos;", "<a b='1'>&</a>",
         lambda o: o == "&lt;a b=&apos;1&apos;&gt;&amp;&lt;/a&gt;")
    case(page, G, "html-entities-unescape", "decodes entities", "&lt;b&gt; &amp; &quot;x&quot; &#39;y&#39; &copy;",
         lambda o: o == "<b> & \"x\" 'y' ©")
    case(page, G, "html-entities-unescape", "text that already has tags keeps them", "&lt;p&gt;Hi&lt;/p&gt; and <b>bold</b>",
         lambda o: o == "<p>Hi</p> and <b>bold</b>")
    case(page, G, "html-entities-unescape", "keeps leading spaces and new lines", "  a\n  b &amp; c",
         lambda o: o == "  a\n  b & c")
    case(page, G, "html-entities-unescape", "keeps a leading new line", "\nabc", lambda o: o == "\nabc")
    case(page, G, "html-entities-unescape", "</textarea> in the text is safe", "a </textarea><b>x &amp; y", lambda o: o == "a </textarea><b>x & y")
    case(page, G, "strip-and-remove-xml-tags", "CDATA text is kept", "<a><![CDATA[1 < 2]]></a>", lambda o: o == "1 < 2")
    case(page, G, "strip-and-remove-xml-tags", "comments and declaration removed", '<?xml version="1.0"?><a>x<!-- c -->y</a>', lambda o: o == "xy")
    case(page, G, "xml-entities-unescape", "decodes entities", "&lt;a&gt; &amp; &apos;x&apos; &quot;y&quot;", lambda o: o == "<a> & 'x' \"y\"")
    case(page, G, "xml-entities-unescape", "text that already has tags keeps them", "<a>1 &lt; 2</a>", lambda o: o == "<a>1 < 2</a>")
    case(page, G, "strip-and-remove-html-tags", "tags and script removed", "<p>Hello <b>World</b></p><script>alert(1)</script>",
         lambda o: o == "Hello World")
    case(page, G, "strip-and-remove-html-tags", "decodes &lt; consistently with &amp;", "<p>1 &lt; 2 &amp; 3</p>",
         lambda o: o == "1 < 2 & 3")
    case(page, G, "strip-and-remove-xml-tags", "tags removed", "<r><a>one</a><b>two</b></r>", lambda o: o == "onetwo")
    case(page, G, "strip-and-remove-xml-tags", "does not delete an XML element named style/script", "<r><style>red</style></r>",
         lambda o: o == "red")
    case(page, G, "word-counter", "counts", "Hello world\nfoo",
         lambda o: o == "Words: 3\nCharacters: 15\nCharacters (without spaces): 13\nLines: 2")
    case(page, G, "word-counter", "multiple spaces and tabs", "a   b\t\tc", lambda o: o.startswith("Words: 3"))
    case(page, G, "word-counter", "empty input", "", lambda o: o.startswith("Words: 0"))
    page.goto(f"{BASE}/tools/conversion/word-counter", wait_until="networkidle")
    page.fill("textarea.conversion-input", "one two three")
    record("3 words" in page.locator("p.hint").last.inner_text(), G, "word-counter: live count updates while typing",
           page.locator("p.hint").last.inner_text())

    # ===== 5. Shared behaviour =====
    G = "5 Shared"
    page.goto(f"{BASE}/tools/conversion/csv-to-json-converter", wait_until="networkidle")
    page.fill("textarea.conversion-input", CSV); page.click("button.primary")
    page.click("button:has-text('Copy result')"); page.wait_for_timeout(150)
    clip = page.evaluate("navigator.clipboard.readText()")
    record(json.loads(clip) == CSV_RECORDS, G, "Copy result puts the output on the clipboard", f"clipboard={clip[:60]!r}")
    record("Copied" in page.locator("button.small").inner_text(), G, "Copy result tells the user it worked", "button label does not change")
    page.click("button:has-text('Clear')")
    record(page.locator("textarea.conversion-input").input_value() == "" and page.locator("pre.conversion-output").count() == 0,
           G, "Clear empties input and output")
    page.fill("textarea.conversion-input", CSV)
    page.press("textarea.conversion-input", "Control+Enter"); page.wait_for_timeout(100)
    record(page.locator("pre.conversion-output").count() == 1, G, "Ctrl+Enter converts", "nothing happens")
    # error then success clears the error
    page.fill("textarea.conversion-input", "{bad"); page.goto(f"{BASE}/tools/conversion/json-to-csv-converter", wait_until="networkidle")
    page.fill("textarea.conversion-input", "{bad"); page.click("button.primary")
    page.fill("textarea.conversion-input", JSON_ARR); page.click("button.primary")
    record(page.locator("p.error").count() == 0 and page.locator("pre.conversion-output").count() == 1,
           G, "error disappears after a good conversion")
    # a failed conversion must clear the old result
    page.click("button.primary"); page.fill("textarea.conversion-input", "{bad"); page.click("button.primary")
    record(page.locator("pre.conversion-output").count() == 0, G, "stale result is removed when new input is invalid")

    # ===== 6. Menu =====
    G = "6 Menu"
    page.goto(f"{BASE}/tools/conversion/csv-to-json-converter", wait_until="networkidle")
    for name in ["Web Dev", "Conversion", "Encode / Decode", "Formatters", "Internet"]:
        page.hover(f"button.nav-btn:has-text('{name}')"); page.wait_for_timeout(200)
        record(page.locator(".mega-all").count() == 0 and "View all" not in page.locator(".nav-item.open").inner_text(),
               G, f"no 'View all' link in the {name} dropdown")
    page.hover("button.nav-btn:has-text('Conversion')"); page.wait_for_timeout(250)
    cols = page.locator(".nav-item.open .mega-col")
    record(cols.count() == 3, G, "Conversion dropdown has 3 columns", f"columns={cols.count()}")
    links = page.locator(".nav-item.open a.mega-link")
    hrefs = [links.nth(i).get_attribute("href") for i in range(links.count())]
    record(sorted(h.rsplit("/", 1)[1] for h in hrefs) == sorted(SLUGS), G,
           "dropdown lists every conversion tool exactly once", f"menu={len(hrefs)} tools={len(SLUGS)}")
    bad = [h for h in hrefs if ctx.request.get(BASE + h).status != 200]
    record(not bad, G, "every dropdown link opens a real page", f"broken={bad[:3]}")
    page.mouse.move(640, 700); page.wait_for_timeout(300)
    page.hover("button.nav-btn:has-text('Conversion')"); page.wait_for_timeout(200)
    page.click("a.mega-link:has-text('Hex To Decimal Converter')"); page.wait_for_url("**/hex-to-decimal-converter")
    record(page.title() == "Hex To Decimal Converter Online", G, "clicking a menu item opens it with its own title", page.title())

    browser.close()

# ---------------------------------------------------------------- report
failed = [r for r in results if r[0] == "FAIL"]
limits = [r for r in results if r[0] == "LIMIT"]
passed = [r for r in results if r[0] == "PASS"]
print(f"\n{len(passed)} passed, {len(failed)} failed, {len(limits)} known limits, {len(results)} total\n")
for label, rows in (("FAIL", failed), ("LIMIT", limits)):
    for status, group, name, detail in rows:
        print(f"{label:5} [{group}] {name}\n      {detail}")
sys.exit(1 if failed else 0)
