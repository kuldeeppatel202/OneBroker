import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import config from "../config";
import logo from "../assets/logo.svg";

const links = [
  { to: "/", label: "Home" },
  { to: "/properties", label: "Properties" },
  { to: "/#about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img className="brand-logo" src={logo} alt="" />
          <span>
            {config.websiteName}
            <small>Private property desk</small>
          </span>
        </Link>

        <div className="nav-links">
          {links.map((link) =>
            link.to.includes("#") ? (
              <a key={link.to} href={link.to}>
                {link.label}
              </a>
            ) : (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            )
          )}
        </div>

        <a className="nav-whatsapp" href={config.socialLinks.whatsapp} target="_blank" rel="noreferrer">
          <MessageCircle size={18} />
          WhatsApp
        </a>

        <button className="mobile-menu-btn" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu">
          {links.map((link) =>
            link.to.includes("#") ? (
              <a key={link.to} href={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ) : (
              <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            )
          )}
          <a href={config.socialLinks.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
