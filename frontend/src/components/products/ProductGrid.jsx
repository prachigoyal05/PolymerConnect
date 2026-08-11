import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, totalCount }) => {
  const displayCount = totalCount ?? products.length;

  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">

          <div>

            <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold text-sm">
              OUR PRODUCTS
            </p>

            <h2 className="text-4xl font-bold text-slate-900 mt-2">
              Explore Our Product Range
            </h2>

          </div>

          <p className="text-slate-600 mt-4 md:mt-0">
            Showing <span className="font-semibold">{displayCount}</span> Products
          </p>

        </div>

        {/* Products */}

        {products.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            No products match your filters. Try adjusting your search.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}

          </div>
        )}

      </div>

    </section>
  );
};

export default ProductGrid;
