import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Target, Eye, TrendingUp } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* ================= ABOUT HERO ================= */}

<section
  className="relative h-[70vh] flex items-center justify-center bg-cover bg-center"
  style={{
    backgroundImage:
      "url('images/about-hero.png')",
  }}
>
  {/* Overlay */}

  {/* <div className="absolute inset-0 bg-black/55"></div>

  <div className="relative z-10 text-center text-white max-w-4xl px-6">

    <p className="uppercase tracking-[0.35em] text-blue-300 font-semibold">
      ABOUT GOYAL POLYMER
    </p>

    <h1 className="text-6xl font-bold mt-6 leading-tight">
      More Than Two Decades
      <br />
      of Manufacturing Excellence
    </h1>

    <p className="mt-8 text-xl leading-9 text-gray-200">
      Since 2001, Goyal Polymer has been manufacturing
      premium water storage solutions trusted by retailers
      across Himachal Pradesh.
    </p>

  </div> */}
</section>

{/* ================= OUR STORY ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >

        <img
          src="/images/about-our-story.png"
          alt="Goyal Polymer craftsman inspecting a finished water tank"
          className="rounded-3xl shadow-xl w-full object-cover"
        />

      </motion.div>

      {/* Right */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        transition={{ duration: 0.6, delay: 0.1 }}
      >

        <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold">
          OUR STORY
        </p>

        <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-slate-900">

          Built From Dedication,
          <br />
          Driven By Quality.

        </h2>

        <p className="mt-8 text-lg leading-8 text-slate-600">

          Founded in 2001, Goyal Polymer started as a
          small manufacturing unit with one vision—
          to manufacture reliable and durable water
          storage solutions without compromising on quality.

        </p>

        <p className="mt-6 text-lg leading-8 text-slate-600">

          Through years of perseverance, continuous
          improvement and customer trust, the company
          steadily expanded its manufacturing capabilities
          and retailer network across Himachal Pradesh.

        </p>

        <p className="mt-6 text-lg leading-8 text-slate-600">

          Today, every product leaving our manufacturing
          unit reflects the same principles on which
          Goyal Polymer was built—quality, trust,
          reliability and long-term relationships.

        </p>

      </motion.div>

    </div>

  </div>

</section>

      {/* ================= OUR JOURNEY ================= */}

<section className="py-24 bg-slate-50">

  <div className="max-w-6xl mx-auto px-6">

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
      className="text-center"
    >

      <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold">
        OUR JOURNEY
      </p>

      <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-slate-900">
        Milestones That Define Us
      </h2>

    </motion.div>

    <div className="mt-20 relative border-l-2 border-slate-200 ml-6">

      {[
        {
          icon: Calendar,
          title: "2001",
          text: "Goyal Polymer was founded with a vision of manufacturing durable and reliable water storage solutions.",
        },
        {
          icon: TrendingUp,
          title: "Growth",
          text: "Expanded manufacturing capabilities and built long-term relationships with retailers.",
        },
        {
          icon: Target,
          title: "Today",
          text: "Proudly serving retailers across Himachal Pradesh with premium water storage products backed by decades of manufacturing excellence.",
        },
      ].map((milestone, i) => (
        <motion.div
          key={milestone.title}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="mb-14 ml-10 relative last:mb-0"
        >

          <div className="absolute -left-[62px] w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-md">
            <milestone.icon size={18} className="text-white" />
          </div>

          <h3 className="text-2xl font-bold text-blue-900">
            {milestone.title}
          </h3>

          <p className="mt-3 text-lg text-slate-600">
            {milestone.text}
          </p>

        </motion.div>
      ))}

    </div>

  </div>

</section>
      {/* Who We Serve */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >

            <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold">
              WHO WE SERVE
            </p>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900">
              Retailers Across Himachal Pradesh
            </h2>

            <p className="mt-8 text-lg leading-8 text-slate-600">

              As a manufacturer, Goyal Polymer supplies products through
              an established retailer network instead of selling directly
              to individual customers.

            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Our water tanks, tank lids and tank stands are available
              through trusted dealers across Himachal Pradesh, ensuring
              reliable availability and consistent product quality.

            </p>

          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >

            <img
              src="/images/about-retailers.png"
              alt="Goyal Polymer team reviewing the product catalogue with a retail partner"
              className="rounded-3xl shadow-xl w-full object-cover"
            />

          </motion.div>

        </div>

      </section>

      {/* ================= OUR COMMITMENT ================= */}

<section className="py-24 bg-slate-50">

  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}

    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
      className="text-center"
    >

      <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold">
        OUR COMMITMENT
      </p>

      <h2 className="mt-4 text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
        Built on Quality.
        <br />
        Driven by Trust.
      </h2>

      <p className="mt-5 max-w-2xl mx-auto text-lg leading-8 text-slate-600">
        Every product we manufacture reflects our commitment to
        quality, innovation and long-term customer relationships.
      </p>

    </motion.div>

    {/* Mission & Vision */}

    <div className="grid lg:grid-cols-2 gap-8 mt-14">

      {/* Mission */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm hover:shadow-xl transition"
      >

        <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
          <Target size={26} className="text-blue-900" />
        </div>

        <h3 className="text-2xl font-bold text-slate-900">
          Our Mission
        </h3>

        <p className="mt-4 text-lg leading-8 text-slate-600">

          To manufacture durable, reliable and innovative
          water storage solutions while maintaining the
          highest standards of quality and customer trust.

        </p>

      </motion.div>

      {/* Vision */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm hover:shadow-xl transition"
      >

        <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
          <Eye size={26} className="text-blue-900" />
        </div>

        <h3 className="text-2xl font-bold text-slate-900">
          Our Vision
        </h3>

        <p className="mt-4 text-lg leading-8 text-slate-600">

          To strengthen our retailer network and become
          one of India's most trusted manufacturers of
          premium water storage solutions through
          continuous innovation and excellence.

        </p>

      </motion.div>

    </div>

  </div>

</section>

      {/* CTA */}

      <section className="relative overflow-hidden bg-blue-950 py-24">

        <div className="absolute inset-0 hero-glow" />

        <div className="relative max-w-5xl mx-auto text-center px-6">

          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Looking for Reliable Water Storage Solutions?
          </h2>

          <p className="mt-6 text-lg text-slate-300">

            Connect with our team and explore our complete range of
            premium water storage products.

          </p>

          <button
            onClick={() => navigate("/contact")}
            className="mt-10 bg-orange-500 text-white px-10 py-4 rounded-xl font-semibold hover:bg-orange-600 transition shadow-lg"
          >
            Contact Us
          </button>

        </div>

      </section>
    </>
  );
};

export default About;
