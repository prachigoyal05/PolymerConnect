import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  BadgeCheck,
  IndianRupee,
  Users,
  Truck,
  MapPin,
  ArrowRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}

      <section className="relative overflow-hidden bg-blue-950 text-white">

        <div className="absolute inset-0 hero-glow" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 lg:py-36">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >

              <p className="uppercase tracking-[0.25em] text-orange-400 font-semibold text-sm">
                BUILT TO STORE. BUILT TO LAST.
              </p>

              <h1 className="mt-6 text-5xl lg:text-6xl font-bold leading-tight">

                Premium Water
                <br />

                <span className="text-blue-300">
                  Storage Solutions
                </span>

              </h1>

              <p className="mt-8 text-lg leading-8 text-slate-300 max-w-xl">

                For over <span className="font-semibold text-white">25 years</span>,
                Goyal Polymer has been manufacturing premium A1 quality water tanks,
                tank lids and tank stands trusted by homes, businesses and industries.

              </p>

              <div className="flex flex-wrap gap-5 mt-10">

                <button
                  onClick={() => navigate("/request-quote")}
                  className="bg-orange-500 text-white font-semibold px-8 py-4 rounded-xl hover:bg-orange-600 transition shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
                >
                  Request a Quote
                </button>

                <button
                  onClick={() => navigate("/products")}
                  className="border border-white/30 text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-950 transition"
                >
                  Explore Products
                </button>

              </div>

            </motion.div>

            {/* Right Image */}

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >

              <img
                src="/images/home-hero.jpg"
                alt="Water Tank"
                className="rounded-3xl shadow-2xl w-full"
              />

            </motion.div>

          </div>

        </div>

      </section>

      {/* Trust Statistics */}

      <section className="bg-white border-b border-gray-200">

        <div className="max-w-7xl mx-auto px-6 py-14">

          <div className="grid grid-cols-2 lg:grid-cols-4 text-center gap-10">

            {[
              { value: "25+", label: "Years of Experience" },
              { value: "60+", label: "Dealer Network" },
              { value: "6,000+", label: "Happy Customers" },
              { value: "A1", label: "Quality Products" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-5xl font-bold text-blue-900">{stat.value}</h2>
                <p className="mt-2 text-slate-600 tracking-wide">{stat.label}</p>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">
            <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold text-sm">
              WHY GOYAL POLYMER
            </p>
            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              Built on Trust, Backed by Quality
            </h2>

            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              For over 25 years, Goyal Polymer has been delivering durable,
              food-grade water storage solutions trusted by thousands of
              homes, businesses, and industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

            {[
              {
                icon: Award,
                title: "25+ Years of Trust",
                text: "A legacy of manufacturing reliable and durable water storage solutions since more than two decades.",
              },
              {
                icon: ShieldCheck,
                title: "Heat & UV Resistant",
                text: "Designed to withstand harsh sunlight and extreme weather conditions.",
              },
              {
                icon: BadgeCheck,
                title: "Warranty Assured",
                text: "Every product is backed by warranty, manufactured using premium-grade raw materials for superior strength and hygiene.",
              },
              {
                icon: IndianRupee,
                title: "Premium Quality, Fair Pricing",
                text: "We never compromise on quality while keeping our products affordable for every customer.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                  <item.icon size={28} className="text-blue-900" />
                </div>

                <h3 className="text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-slate-600 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* Our Product Range */}

      <section className="py-28 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold text-sm">
              WHAT WE MANUFACTURE
            </p>

            <h2 className="mt-3 text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Our Product Range
            </h2>

            <p className="mt-5 text-lg text-slate-600 max-w-3xl mx-auto leading-8">
              Discover durable and reliable water storage solutions
              manufactured to meet residential, commercial and
              industrial requirements.
            </p>

          </div>

          <div className="grid lg:grid-cols-3 gap-10 mt-16">

            {[
              {
                image: "/images/products/tanks/500l-white.jpg",
                title: "Water Tanks",
                text: "Residential • Commercial • Industrial",
                category: "tank",
              },
              {
                image: "/images/products/lids/lid-1.jpg",
                title: "Tank Lids",
                text: "Strong and perfectly fitted lids designed for durability and protection.",
                category: "lid",
              },
              {
                image: "/images/products/stands/stand-1.jpg",
                title: "Tank Stands",
                text: "Heavy-duty tank stands engineered for strength, balance and long service life.",
                category: "stand",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300"
              >

                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">

                  <h3 className="text-2xl font-bold text-slate-900">
                    {card.title}
                  </h3>

                  <p className="mt-4 text-slate-600 leading-7">
                    {card.text}
                  </p>

                  <button
                    onClick={() => navigate(`/products?category=${card.category}`)}
                    className="mt-8 inline-flex items-center gap-2 text-blue-900 font-semibold hover:text-orange-600 transition"
                  >
                    View Products <ArrowRight size={16} />
                  </button>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* Dealer Network */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-3 gap-10">

            {[
              { icon: Truck, title: "60+ Dealers", text: "An established retailer network delivering our products reliably across the region." },
              { icon: MapPin, title: "Himachal Pradesh", text: "Manufactured locally and supplied to trusted dealers across the state." },
              { icon: Users, title: "6,000+ Customers", text: "Homes, businesses and industries who rely on our products every day." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-5 p-8 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <div className="w-14 h-14 rounded-xl bg-orange-500 flex items-center justify-center shrink-0">
                  <item.icon size={26} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* Quality Assurance */}

      <section className="py-28 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-20 items-center">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/images/home-QA.jpeg"
                alt="Quality"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
            >

              <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold text-sm">
                QUALITY ASSURANCE
              </p>

              <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
                Quality You Can Trust
              </h2>

              <p className="mt-6 text-lg text-slate-600 leading-8">
                Every product manufactured by Goyal Polymer is built
                with precision, premium materials and strict quality
                standards to deliver long-lasting performance.
              </p>

              <div className="mt-10 space-y-4">

                {[
                  "25+ Years of Manufacturing Excellence",
                  "Premium A1 Quality Products",
                  "Food Grade Material",
                  "UV Stabilized Tanks",
                  "Warranty Available",
                  "Affordable Pricing",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <BadgeCheck size={20} className="text-orange-500 shrink-0" />
                    <p className="text-slate-700">{point}</p>
                  </div>
                ))}

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="relative overflow-hidden bg-blue-950 text-white py-24">

        <div className="absolute inset-0 hero-glow" />

        <div className="relative max-w-5xl mx-auto text-center px-6">

          <h2 className="text-4xl lg:text-5xl font-bold">
            Looking for the Right Water Storage Solution?
          </h2>

          <p className="mt-6 text-lg text-slate-300">
            Contact our team today to discuss your requirements and get
            a customised quotation.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-10">

            <button
              onClick={() => navigate("/request-quote")}
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition shadow-lg"
            >
              Request a Quote
            </button>

            <button
              onClick={() => navigate("/contact")}
              className="border border-white/30 px-8 py-3 rounded-lg hover:bg-white hover:text-blue-950 transition"
            >
              Contact Us
            </button>

          </div>

        </div>

      </section>
    </>
  );
};

export default Home;
