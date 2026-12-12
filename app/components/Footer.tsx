"use client";

import Link from "next/link";
import { footerColumns, type FooterLink } from "../lib/footer";
import type { ToolId } from "../lib/types";

type Props = {
  /** Provided by the home page so tool links can open the tool in place. */
  onSelectTool?: (id: ToolId) => void;
};

function FooterItem({
  link,
  onSelectTool,
}: {
  link: FooterLink;
  onSelectTool?: (id: ToolId) => void;
}) {
  const toolId = link.toolId;

  if (toolId) {
    if (onSelectTool) {
      return (
        <button
          type="button"
          className="footer-link"
          onClick={() => onSelectTool(toolId)}
        >
          {link.label}
        </button>
      );
    }
    // Not on the home page (e.g. About): go home to the tools section.
    return (
      <Link className="footer-link" href={`/#${toolId}`}>
        {link.label}
      </Link>
    );
  }

  if (link.href) {
    if (link.href.startsWith("http")) {
      return (
        <a
          className="footer-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
        </a>
      );
    }
    return (
      <Link className="footer-link" href={link.href}>
        {link.label}
      </Link>
    );
  }

  return (
    <span className="footer-link soon" title="Coming soon">
      {link.label}
    </span>
  );
}

export default function Footer({ onSelectTool }: Props) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/">
              <span className="brandmark">DTB</span>
              <span>DevToolbox</span>
            </Link>
            <p>
              Free online tools for developers and everyone else. No sign-up, no
              installs.
            </p>
          </div>

          {footerColumns.map((col) => (
            <nav className="footer-col" key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterItem link={link} onSelectTool={onSelectTool} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 DevToolbox</span>
          <span>Made for people who build the web.</span>
        </div>
      </div>
    </footer>
  );
}
