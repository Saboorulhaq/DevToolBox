"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { tools, toolPath } from "../lib/tools";

/** Old links looked like /#diff. Send them to the tool's own page. */
export default function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    function check() {
      const id = window.location.hash.slice(1);
      const match = tools.find((t) => t.id === id);
      if (match) router.replace(toolPath(match));
    }
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [router]);
  return null;
}
