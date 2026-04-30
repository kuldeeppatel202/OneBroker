import { MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import config from "../config";
import logo from "../assets/logo.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img className="brand-logo" src={logo} alt="" />
            <span>{config.websiteName}</span>
          </div>
          <p>{config.tagline}</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Areas Covered</h3>
          <p>Noida</p>
          <p>Greater Noida</p>
          <p>Delhi NCR</p>
        </div>

        <div>
          <h3>Talk to Broker</h3>
          <a className="footer-action" href={config.socialLinks.whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={17} />
            WhatsApp
          </a>
          <a className="footer-action" href={`tel:${config.brokerCallPhone}`}>
            <Phone size={17} />
            {config.brokerCallPhone}
          </a>
        </div>
      </div>
      <div className="copyright">(c) 2026 OneBroker. All rights reserved.</div>
    </footer>
  );
}
