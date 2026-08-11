import { Search } from "lucide-react";

const selectClass =
  "border border-slate-300 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition";

const ProductFilters = ({
  filters,
  setFilters,
  categories = [],
}) => {
  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="bg-slate-50 py-10 -mt-8 relative">

      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

          <div className="grid lg:grid-cols-6 md:grid-cols-2 gap-6">

            {/* Search */}

            <div className="relative lg:col-span-2">

              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                name="search"
                placeholder="Search Products..."
                value={filters.search}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
              />

            </div>

            {/* Category */}

            <select
              name="category"
              value={filters.category}
              onChange={handleChange}
              className={selectClass}
            >
              <option value="">Category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>

            {/* Capacity */}

            <select
              name="capacity"
              value={filters.capacity}
              onChange={handleChange}
              className={selectClass}
            >
              <option value="">Capacity</option>
              <option>500L</option>
              <option>1000L</option>
              <option>2000L</option>
            </select>

            {/* Weight */}

            <select
              name="weight"
              value={filters.weight}
              onChange={handleChange}
              className={selectClass}
            >
              <option value="">Weight</option>
              <option>Light</option>
              <option>Heavy</option>
            </select>

            {/* Brand */}

            <select
              name="brand"
              value={filters.brand}
              onChange={handleChange}
              className={selectClass}
            >
              <option value="">Brand</option>
              <option>Snowtex</option>
              <option>Jindal</option>
            </select>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ProductFilters;
