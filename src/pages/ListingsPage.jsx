import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import PropertyDetailModal from "../components/PropertyDetailModal";
import PropertyGrid from "../components/PropertyGrid";
import properties from "../data/properties.json";
import { defaultFilters, filterAndSortProperties } from "../utils/filters";

function filtersFromParams(searchParams) {
  return {
    ...defaultFilters,
    search: searchParams.get("search") || defaultFilters.search,
    type: searchParams.get("type") || defaultFilters.type,
    category: searchParams.get("category") || defaultFilters.category,
    bedrooms: searchParams.get("bedrooms") || defaultFilters.bedrooms,
    budget: searchParams.get("budget") || defaultFilters.budget,
    furnished: searchParams.get("furnished") ? searchParams.get("furnished").split(",") : [],
    sort: searchParams.get("sort") || defaultFilters.sort,
  };
}

export default function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selected, setSelected] = useState(null);
  const filters = filtersFromParams(searchParams);

  const updateFilters = (nextFilters) => {
    const params = new URLSearchParams();
    Object.entries(nextFilters).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        if (value.length) params.set(key, value.join(","));
        return;
      }
      if (value && value !== defaultFilters[key]) params.set(key, value);
    });
    setSearchParams(params);
  };

  const filtered = useMemo(() => filterAndSortProperties(properties, filters), [filters]);
  const availableCount = properties.filter((property) => property.isAvailable).length;

  return (
    <main className="listings-page">
      <section className="page-title">
        <p className="eyebrow">Properties</p>
        <h1>Browse plots, flats, and shops</h1>
        <p>Showing {filtered.length} of {availableCount} properties</p>
      </section>

      <div className="listings-layout">
        <FilterBar filters={filters} onChange={updateFilters} />
        <PropertyGrid properties={filtered} onViewDetails={setSelected} />
      </div>

      <PropertyDetailModal property={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
