import { Search, SlidersHorizontal } from "lucide-react";

const furnishingOptions = ["Furnished", "Semi-Furnished", "Unfurnished"];

export default function FilterBar({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });
  const toggleFurnished = (value) => {
    const next = filters.furnished.includes(value)
      ? filters.furnished.filter((item) => item !== value)
      : [...filters.furnished, value];
    update("furnished", next);
  };

  return (
    <section className="filter-bar">
      <div className="filter-title">
        <SlidersHorizontal size={20} />
        <h2>Filters</h2>
      </div>

      <label className="field wide">
        <span>Search</span>
        <div className="input-icon">
          <Search size={17} />
          <input
            value={filters.search}
            onChange={(event) => update("search", event.target.value)}
            placeholder="Location / Colony name"
          />
        </div>
      </label>

      <label className="field">
        <span>Type</span>
        <select value={filters.type} onChange={(event) => update("type", event.target.value)}>
          <option value="all">All</option>
          <option value="flat">Flat</option>
          <option value="plot">Plot</option>
          <option value="shop">Shop</option>
        </select>
      </label>

      <label className="field">
        <span>Category</span>
        <select value={filters.category} onChange={(event) => update("category", event.target.value)}>
          <option value="all">All</option>
          <option value="rent">For Rent</option>
          <option value="sale">For Sale</option>
        </select>
      </label>

      <label className="field">
        <span>Bedrooms</span>
        <select value={filters.bedrooms} onChange={(event) => update("bedrooms", event.target.value)}>
          <option value="any">Any</option>
          <option value="1">1 BHK</option>
          <option value="2">2 BHK</option>
          <option value="3">3 BHK</option>
          <option value="4">4+ BHK</option>
        </select>
      </label>

      <label className="field">
        <span>Budget up to ₹{Number(filters.budget).toLocaleString("en-IN")}</span>
        <input
          type="range"
          min="0"
          max="10000000"
          step="50000"
          value={filters.budget}
          onChange={(event) => update("budget", event.target.value)}
        />
      </label>

      <div className="field furnished-group">
        <span>Furnished</span>
        <div className="checkbox-row">
          {furnishingOptions.map((option) => (
            <label key={option}>
              <input
                type="checkbox"
                checked={filters.furnished.includes(option)}
                onChange={() => toggleFurnished(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <label className="field">
        <span>Sort By</span>
        <select value={filters.sort} onChange={(event) => update("sort", event.target.value)}>
          <option value="newest">Newest</option>
          <option value="price-low">Price Low-High</option>
          <option value="price-high">Price High-Low</option>
        </select>
      </label>
    </section>
  );
}
