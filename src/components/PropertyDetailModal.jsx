import { useState } from "react";
import { Bath, BedDouble, Clipboard, Home, MapPin, Ruler, Share2, X } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import { formatCurrency } from "../utils/filters";

export default function PropertyDetailModal({ property, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!property) return null;

  const highlights = [
    ["Area", `${property.area} ${property.areaUnit}`, Ruler],
    ["Bedrooms", property.bedrooms ? `${property.bedrooms}` : "N/A", BedDouble],
    ["Bathrooms", property.bathrooms ? `${property.bathrooms}` : "N/A", Bath],
    ["Floor", property.floor || "N/A", Home],
    ["Facing", property.facing || "N/A", MapPin],
    ["Furnished", property.furnished || "N/A", Clipboard],
  ];

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="detail-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={24} />
        </button>

        <div className="detail-gallery">
          <img src={property.images[activeImage]} alt={property.title} />
          {property.images.length > 1 && (
            <div className="thumbs">
              {property.images.map((image, index) => (
                <button
                  key={image}
                  className={activeImage === index ? "active" : ""}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={image} alt={`${property.title} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-content">
          <div className="detail-head">
            <div>
              <p className="eyebrow">{property.colony}</p>
              <h2>{property.title}</h2>
              <p className="location">
                <MapPin size={17} />
                {property.location}
              </p>
            </div>
            <button className="share-btn" onClick={copyLink}>
              <Share2 size={17} />
              {copied ? "Copied" : "Share"}
            </button>
          </div>

          <p className="detail-price">{formatCurrency(property.price, property.priceUnit)}</p>

          <div className="highlight-grid">
            {highlights.map(([label, value, Icon]) => (
              <div key={label} className="highlight">
                <Icon size={18} />
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <section className="detail-section">
            <h3>Description</h3>
            <p>{property.description}</p>
          </section>

          <section className="detail-section">
            <h3>Amenities</h3>
            <div className="amenities">
              {property.amenities.map((amenity) => (
                <span key={amenity}>{amenity}</span>
              ))}
            </div>
          </section>

          <div className="sticky-modal-cta">
            <WhatsAppButton property={property} size="large" />
          </div>
        </div>
      </div>
    </div>
  );
}
