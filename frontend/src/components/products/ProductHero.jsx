const ProductHero = () => {
  return (
    <section className="relative overflow-hidden bg-blue-950 text-white">

      <div className="absolute inset-0 hero-glow" />

      <div className="relative max-w-7xl mx-auto px-6 py-24">

        <div className="max-w-3xl">

          <p className="uppercase tracking-[0.3em] text-orange-400 font-semibold text-sm">
            OUR PRODUCTS
          </p>

          <h1 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
            Premium Water
            <br />
            Storage Solutions
          </h1>

          <p className="mt-8 text-xl text-slate-300 leading-9">
            Explore our range of premium quality water tanks,
            tank lids and tank stands manufactured with
            durability, performance and long-lasting reliability
            in mind.
          </p>

        </div>

      </div>

    </section>
  );
};

export default ProductHero;
