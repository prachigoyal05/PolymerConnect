import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ProductHero from "../components/products/ProductHero";
import ProductFilters from "../components/products/ProductFilters";
import ProductGrid from "../components/products/ProductGrid";

import { getCategories, getProducts } from "../services/productService";

const Products = () => {
  const [searchParams] = useSearchParams();
  const [productsData, setProductsData] = useState([]);
  const [count, setCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    search: "",
    category: searchParams.get("category") || "",
    capacity: "",
    weight: "",
    brand: "",
  });

  // Load categories once.
  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  // Reset to page 1 whenever filters change.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset pagination when filter criteria change
    setPage(1);
  }, [filters.search, filters.category, filters.capacity, filters.weight, filters.brand]);

  // Debounce the search box so we don't fire a request per keystroke.
  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(filters.search), 400);
    return () => clearTimeout(timeout);
  }, [filters.search]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await getProducts({
          search: debouncedSearch || undefined,
          category_slug: filters.category || undefined,
          capacity: filters.capacity || undefined,
          weight: filters.weight || undefined,
          brand: filters.brand || undefined,
          page,
        });
        setProductsData(data.results);
        setCount(data.count);
        setHasNext(Boolean(data.next));
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch, filters.category, filters.capacity, filters.weight, filters.brand, page, reloadKey]);

  return (
    <>

      <ProductHero />

      <ProductFilters
        filters={filters}
        setFilters={setFilters}
        categories={categories}
      />

      {error ? (
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <p className="text-lg text-slate-700 mb-4">
            We couldn't load products right now. The server may be temporarily unavailable.
          </p>
          <button
            onClick={() => setReloadKey((k) => k + 1)}
            className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition"
          >
            Retry
          </button>
        </div>
      ) : loading ? (
        <div className="max-w-3xl mx-auto px-6 py-20 text-center text-slate-600">
          Loading products...
        </div>
      ) : (
        <>
          <ProductGrid products={productsData} totalCount={count} />

          {(page > 1 || hasNext) && (
            <div className="flex items-center justify-center gap-4 pb-16">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex items-center gap-1 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-700 hover:border-orange-400 disabled:opacity-40 disabled:hover:border-slate-300 transition"
              >
                <ChevronLeft size={18} />
                Prev
              </button>
              <span className="text-slate-600">Page {page}</span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!hasNext}
                className="flex items-center gap-1 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-700 hover:border-orange-400 disabled:opacity-40 disabled:hover:border-slate-300 transition"
              >
                Next
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}

    </>
  );
};

export default Products;
