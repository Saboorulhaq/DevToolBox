"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import { menu, type MenuCategory } from "../lib/menu";
import { WEBDEV_PATH } from "../lib/tools";

const CLOSE_DELAY = 140;

function Chevron() {
  return (
    <svg
      className="nav-chevron"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function MenuPanel({
  category,
  onNavigate,
}: {
  category: MenuCategory;
  onNavigate: () => void;
}) {
  const single =
    category.columns.length === 1 && !category.columns[0].title;
  const live = category.columns.some((c) => c.items.some((i) => i.href));
  return (
    <div className={`mega ${single ? "single" : ""}`} role="group" aria-label={`${category.label} tools`}>
      {!live && (
        <p className="mega-soon">
          These tools are coming soon. Meanwhile, try the{" "}
          <Link href={WEBDEV_PATH} onClick={onNavigate}>
            Web Dev tools
          </Link>
          .
        </p>
      )}
      <div
        className="mega-cols"
        style={{
          gridTemplateColumns: `repeat(${category.columns.length}, minmax(0, 1fr))`,
        }}
      >
        {category.columns.map((col) => (
          <div className="mega-col" key={col.title}>
            {col.title && <div className="mega-title">{col.title}</div>}
            <ul>
              {col.items.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link
                      className="mega-link"
                      href={item.href}
                      onClick={onNavigate}
                    >
                      {item.icon && (
                        <span className="mega-icon" aria-hidden="true">
                          {item.icon}
                        </span>
                      )}
                      {item.label}
                    </Link>
                  ) : (
                    <span className="mega-link soon" aria-disabled="true">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCat, setMobileCat] = useState<string | null>("web-dev");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const cancelClose = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const closeAll = useCallback(() => {
    cancelClose();
    setOpenId(null);
    setMobileOpen(false);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    timer.current = setTimeout(() => setOpenId(null), CLOSE_DELAY);
  }, [cancelClose]);

  // Close menus after navigating.
  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  // Escape closes; clicking elsewhere closes.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeAll();
    }
    function onDown(e: MouseEvent) {
      if (!navRef.current?.contains(e.target as Node)) setOpenId(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [closeAll]);

  const activeSection = pathname.startsWith(WEBDEV_PATH) ? "web-dev" : pathname.startsWith("/tools/conversion") ? "conversion" : null;

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Logo />

        <nav
          className={`main-nav ${mobileOpen ? "open" : ""}`}
          aria-label="Main"
          ref={navRef}
        >
          <ul>
            {menu.map((cat, index) => {
              const open = openId === cat.id;
              const mobileExpanded = mobileCat === cat.id;
              return (
                <li
                  key={cat.id}
                  className={`nav-item ${open ? "open" : ""} ${
                    mobileExpanded ? "m-open" : ""
                  } ${index >= 3 ? "align-right" : ""}`}
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenId(cat.id);
                  }}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    className={`nav-btn ${
                      open || activeSection === cat.id ? "active" : ""
                    }`}
                    aria-expanded={open || (mobileOpen && mobileExpanded)}
                    aria-haspopup="true"
                    onClick={() => {
                      // Touch / keyboard: toggle. (Hover opens it on desktop.)
                      setOpenId(open ? null : cat.id);
                      setMobileCat(mobileExpanded ? null : cat.id);
                    }}
                  >
                    {cat.label}
                    <Chevron />
                  </button>
                  <MenuPanel category={cat} onNavigate={closeAll} />
                </li>
              );
            })}
          </ul>
        </nav>

        <SearchBar />

        <button
          type="button"
          className="nav-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
