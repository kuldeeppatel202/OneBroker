import { Bath, BedDouble, CalendarDays, MapPin, Ruler, Star } from "lucide-react";
import Badge from "./Badge";
import WhatsAppButton from "./WhatsAppButton";
import { daysAgo, formatCurrency } from "../utils/filters";

function badgeFor(property) {
  if (property.type === "plot") return { tone: "amber", label: "PLOT" };
  if (property.category === "sale") return { tone: "green", label: "FOR SALE" };
  return { tone: "blue", label: "FOR RENT" };
}

export default function PropertyCard({ property, onViewDetails }) {
  const badge = badgeFor(property);
  const image = property.images?.[0];

  return (
    <article className="property-card">
      <div className="property-image-wrap">
        <img src={image} alt={property.title} className="property-image" />
        <div className="card-badges">
          <Badge tone={badge.tone}>{badge.label}</Badge>
          {property.isFeatured && (
            <span className="featured-ribbon">
              <Star size={13} fill="currentColor" />
              Featured
            </span>
          )}
        </div>
      </div>

      <div className="property-body">
        <div className="posted">
          <CalendarDays size={15} />
          {daysAgo(property.postedDate)}
        </div>
        <h3>{property.title}</h3>
        <p className="location">
          <MapPin size={16} />
          {property.location}
        </p>
        <p className="colony-name">{property.colony}</p>
        <p className="price">{formatCurrency(property.price, property.priceUnit)}</p>

        <div className="facts">
          <span>
            <Ruler size={16} />
            {property.area} {property.areaUnit}
          </span>
          {property.bedrooms && (
            <span>
              <BedDouble size={16} />
              {property.bedrooms} Bed
            </span>
          )}
          {property.bathrooms && (
            <span>
              <Bath size={16} />
              {property.bathrooms} Bath
            </span>
          )}
        </div>
      </div>

      <div className="card-actions">
        <button className="secondary-btn" onClick={() => onViewDetails(property)}>
          View Details
        </button>
        <WhatsAppButton property={property} label="WhatsApp" />
      </div>
    </article>
  );
}
