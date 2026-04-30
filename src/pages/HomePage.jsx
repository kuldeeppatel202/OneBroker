import { Building2, CheckCircle2, Home, MessageCircle, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import PropertyGrid from "../components/PropertyGrid";
import PropertyDetailModal from "../components/PropertyDetailModal";
import properties from "../data/properties.json";
import { useState } from "react";

export default function HomePage() {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();
  const featured = properties.filter((property) => property.isFeatured).slice(0, 6);

  const categories = [
    { label: "Flats for Rent", icon: Home, path: "/properties?type=flat&category=rent" },
    { label: "Plots for Sale", icon: Building2, path: "/properties?type=plot&category=sale" },
    { label: "Shops", icon: Building2, path: "/properties?type=shop" },
  ];

  return (
    <main>
      <HeroBanner />

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Featured Properties</p>
            <h2>Fresh listings worth a closer look</h2>
          </div>
          <Link className="text-link" to="/properties">
            View all properties
          </Link>
        </div>
        <PropertyGrid properties={featured} onViewDetails={setSelected} />
      </section>

      <section className="section subtle-band">
        <div className="section-head">
          <div>
            <p className="eyebrow">Browse by Category</p>
            <h2>Jump straight into what you need</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map(({ label, icon: Icon, path }) => (
            <button key={label} onClick={() => navigate(path)} className="category-card">
              <Icon size={28} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-head centered">
          <div>
            <p className="eyebrow">Why OneBroker?</p>
            <h2>Simple property discovery, direct broker access</h2>
          </div>
        </div>
        <div className="why-grid">
          <div>
            <CheckCircle2 size={28} />
            <h3>No Brokerage Fee</h3>
            <p>Transparent listings and direct communication with no hidden surprises.</p>
          </div>
          <div>
            <MessageCircle size={28} />
            <h3>Direct WhatsApp Connect</h3>
            <p>Every listing opens a pre-filled WhatsApp chat for fast enquiries.</p>
          </div>
          <div>
            <ShieldCheck size={28} />
            <h3>Verified Listings</h3>
            <p>Static, curated inventory maintained by the broker for cleaner browsing.</p>
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div>
          <p className="eyebrow">Testimonials</p>
          <h2>Trusted by home seekers across NCR</h2>
        </div>
        <div className="testimonial-grid">
          <blockquote>"I found a ready-to-move flat in one phone call. The WhatsApp connect made it effortless."</blockquote>
          <blockquote>"Clear plot details, quick site visit, and no confusing back-and-forth."</blockquote>
          <blockquote>"The listings were practical and current, exactly what I needed while relocating."</blockquote>
        </div>
      </section>

      <PropertyDetailModal property={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
