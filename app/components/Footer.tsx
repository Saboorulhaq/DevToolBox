import Link from "next/link";
import { footerColumns, type FooterLink } from "../lib/footer";
import { tools, toolPath } from "../lib/tools";
import { LogoMark } from "./Logo";

function FooterItem({ link }: { link: FooterLink }) {
  const tool = link.toolId ? tools.find((t) => t.id === link.toolId) : null;
  const href = tool ? toolPath(tool) : link.href;

  if (href) {
    if (href.startsWith("http")) {
      return (
        <a
          className="footer-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
        </a>
      );
    }
    return (
      <Link className="footer-link" href={href}>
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

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/" aria-label="DevToolbox home">
              <LogoMark size={30} />
              <span className="brand-text">
                Dev<span className="accent">Toolbox</span>
              </span>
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
                    <FooterItem link={link} />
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
