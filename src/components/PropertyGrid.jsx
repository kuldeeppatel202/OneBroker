import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ properties, onViewDetails }) {
  if (!properties.length) {
    return (
      <div className="empty-state">
        <h3>No properties match your filters.</h3>
        <p>Try adjusting location, budget, type, or furnishing.</p>
      </div>
    );
  }

  return (
    <div className="property-grid">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
}
