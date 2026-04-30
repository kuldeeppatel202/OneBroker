export const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  bedrooms: "any",
  budget: "10000000",
  furnished: [],
  sort: "newest",
};

export function filterAndSortProperties(properties, filters) {
  const search = filters.search.trim().toLowerCase();
  const maxBudget = Number(filters.budget || defaultFilters.budget);

  const filtered = properties.filter((property) => {
    const matchesSearch =
      !search ||
      property.location.toLowerCase().includes(search) ||
      property.colony.toLowerCase().includes(search) ||
      property.title.toLowerCase().includes(search);
    const matchesType = filters.type === "all" || property.type === filters.type;
    const matchesCategory =
      filters.category === "all" || property.category === filters.category;
    const matchesBudget = property.price <= maxBudget;
    const matchesBedrooms =
      filters.bedrooms === "any" ||
      (filters.bedrooms === "4" && Number(property.bedrooms) >= 4) ||
      Number(property.bedrooms) === Number(filters.bedrooms);
    const matchesFurnished =
      !filters.furnished.length ||
      (property.furnished && filters.furnished.includes(property.furnished));

    return (
      property.isAvailable &&
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesBudget &&
      matchesBedrooms &&
      matchesFurnished
    );
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === "price-low") return a.price - b.price;
    if (filters.sort === "price-high") return b.price - a.price;
    return new Date(b.postedDate) - new Date(a.postedDate);
  });
}

export function formatCurrency(price, unit) {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

  return unit === "month" ? `${formatted}/month` : formatted;
}

export function daysAgo(dateString) {
  const ms = Date.now() - new Date(dateString).getTime();
  const days = Math.max(0, Math.floor(ms / 86400000));
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}
