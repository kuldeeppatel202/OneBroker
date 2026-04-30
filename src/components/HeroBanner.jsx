import { useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import config from "../config";

export default function HeroBanner() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");

  const submit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (type !== "all") params.set("type", type);
    if (category !== "all") params.set("category", category);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(5,18,38,.92), rgba(5,18,38,.58) 48%, rgba(5,18,38,.2)), url(${config.heroImage})`,
      }}
    >
      <div className="hero-content">
        <p className="eyebrow">{config.tagline}</p>
        <h1>Curated homes and land, handled directly.</h1>
        <p className="hero-subtitle">Premium plots, rental flats, and commercial spaces across NCR.</p>

        <form className="hero-search" onSubmit={submit}>
          <label>
            <span>Location</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Noida, colony, sector..."
            />
          </label>
          <label>
            <span>Type</span>
            <select value={type} onChange={(event) => setType(event.target.value)}>
              <option value="all">All</option>
              <option value="flat">Flat</option>
              <option value="plot">Plot</option>
              <option value="shop">Shop</option>
            </select>
          </label>
          <label>
            <span>Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">All</option>
              <option value="rent">For Rent</option>
              <option value="sale">For Sale</option>
            </select>
          </label>
          <button type="submit">
            <Search size={18} />
            Search
          </button>
        </form>

        <div className="stats-bar">
          <strong>
            150+ <span>Properties</span>
          </strong>
          <strong>
            3 <span>Cities</span>
          </strong>
          <strong>
            500+ <span>Happy Clients</span>
          </strong>
        </div>
      </div>
    </section>
  );
}
