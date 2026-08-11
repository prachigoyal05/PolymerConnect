import { useState } from "react";
import { motion } from "framer-motion";
import { submitEnquiry } from "../services/enquiry";
import {
  MapPin,
  Clock,
  Mail,
  Phone,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const inputClass =
  "w-full border border-slate-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
});

const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });
};

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        await submitEnquiry(formData);

        alert("Enquiry submitted successfully!");

        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        });

    } catch (error) {
        console.error(error);
        alert("Something went wrong.");
    }
};

  return (
    <>
      {/* ================= CONTACT HERO ================= */}

<section className="relative overflow-hidden bg-blue-950 text-white">

  <div className="absolute inset-0 hero-glow" />

  <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">

    <p className="uppercase tracking-[0.3em] text-orange-400 font-semibold text-sm">
      CONTACT US
    </p>

    <h1 className="mt-6 text-5xl lg:text-6xl font-bold">
      Let's Start a Conversation
    </h1>

    <p className="mt-8 max-w-3xl mx-auto text-xl leading-9 text-slate-300">
      Whether you're a retailer looking for a trusted manufacturing
      partner or have questions about our products, our team is here
      to help you.
    </p>

  </div>

</section>


{/* ================= CONTACT SECTION ================= */}

<section className="bg-slate-100 py-20">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-5 gap-10 items-start">

      {/* ================= FORM ================= */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        id="enquiry-form"
        className="lg:col-span-3 bg-white rounded-3xl shadow-xl border border-slate-200 p-10 lg:p-12"
      >

        <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold">
          GET IN TOUCH
        </p>

        <h2 className="text-4xl font-bold text-slate-900 mt-3">
          Request Product Information
        </h2>

        <p className="mt-4 text-lg text-slate-600">
          Fill in your details and our team will get back to you shortly.
        </p>

        <form onSubmit={handleSubmit}
         className="mt-10 space-y-6">

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
            />

          </div>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
          />

          <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
            className={inputClass}
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Tell us about your requirements..."
             onChange={handleChange}
             value={formData.message}
            className={`${inputClass} resize-none`}
          ></textarea>

          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
          >
            Send Enquiry
          </button>

        </form>

      </motion.div>

      {/* ================= CONTACT INFO ================= */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="lg:col-span-2 bg-blue-950 rounded-3xl shadow-xl text-white p-10"
      >

        <h2 className="text-3xl font-bold">
          Contact Information
        </h2>

        <p className="mt-4 text-slate-300">
          We'd love to hear from you.
        </p>

        <div className="mt-10 space-y-7">

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <MapPin size={18} className="text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Address</h3>
              <p className="mt-1 text-slate-300 leading-7">
                Goyal Polymer-Sector 6, Near Apple Market,
                <br />
                Parwanoo, Himachal Pradesh
                <br />
                Left Turn Just After Toll Plaza,
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <Phone size={18} className="text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="mt-1 text-slate-300">
                +91 9218634276
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <Mail size={18} className="text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="mt-1 text-slate-300">
                poojagoyal9877@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <Clock size={18} className="text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Business Hours</h3>
              <p className="mt-1 text-slate-300">
                Monday – Saturday
                <br />
                9:00 AM – 6:00 PM
              </p>
            </div>
          </div>

        </div>

      </motion.div>

    </div>

  </div>

</section>

      {/* ================= MAP ================= */}


<section className="py-20 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-12 items-center">

      {/* Left */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >

        <p className="uppercase tracking-[0.25em] text-orange-600 font-semibold">
          VISIT US
        </p>

        <h2 className="text-4xl font-bold text-slate-900 mt-3">
          Visit Our Manufacturing Unit
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          We welcome our retailers and business partners to visit our
          manufacturing facility and explore our complete range of
          premium water storage solutions.
        </p>

        {/* Address */}

        <div className="flex items-start gap-4 mt-10">

          <div className="bg-orange-50 p-3 rounded-xl">

            <MapPin size={24} className="text-orange-600" />

          </div>

          <div>

            <h3 className="text-xl font-semibold text-slate-900">
              Address
            </h3>

            <p className="mt-2 text-slate-600 leading-7">
              Goyal Polymer
              <br />
              Sector 6, Near Apple Market
              <br />
              Left Turn Just After Toll Plaza
              <br />
              Parwanoo, Himachal Pradesh – 173220
            </p>

          </div>

        </div>

        {/* Working Hours */}

        <div className="flex items-start gap-4 mt-8">

          <div className="bg-orange-50 p-3 rounded-xl">

            <Clock size={24} className="text-orange-600" />

          </div>

          <div>

            <h3 className="text-xl font-semibold text-slate-900">
              Working Hours
            </h3>

            <p className="mt-2 text-slate-600 leading-7">
              Monday – Saturday
              <br />
              9:00 AM – 6:00 PM
            </p>

          </div>

        </div>

      </motion.div>

      {/* Right */}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="rounded-3xl overflow-hidden shadow-xl border border-slate-200"
      >

        <iframe
          title="Goyal Polymer Location"
          src="https://maps.google.com/maps?q=30.837656,76.971582&z=17&output=embed"
          width="100%"
          height="420"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        ></iframe>

      </motion.div>

    </div>

  </div>

</section>
      {/* ================= CTA ================= */}

<section className="relative overflow-hidden bg-blue-950 py-20">

  <div className="absolute inset-0 hero-glow" />

  <div className="relative max-w-5xl mx-auto text-center px-6">

    <p className="uppercase tracking-[0.25em] text-orange-400 font-semibold text-sm">
      LET'S CONNECT
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-white mt-4">
      Looking for Reliable Water Storage Solutions?
    </h2>

    <p className="mt-6 text-lg text-slate-300 leading-8 max-w-3xl mx-auto">
      Whether you're a retailer looking to partner with us or need
      product information, our team is ready to assist you.
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">

      {/* Contact Button */}

      <button
        onClick={() =>
          document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" })
        }
        className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-600 transition shadow-lg"
      >
        Send Enquiry
      </button>

      {/* WhatsApp Button */}

      <a
        href="https://wa.me/919218634276?text=Hello%20Goyal%20Polymer,%0A%0AI%20am%20interested%20in%20your%20products.%0A%0AName:%0ACity:%0ABusiness%20/%20Shop%20Name:%0AProducts%20Required:%0A%0AThank%20you."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition"
      >
        Chat on WhatsApp
      </a>

    </div>

  </div>

</section>

    </>
  );
};

export default Contact;
