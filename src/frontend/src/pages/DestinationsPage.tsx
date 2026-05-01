import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { DESTINATIONS } from "../data/destinations";

type Filter = "all" | "uttarakhand" | "himachal";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All Destinations" },
  { key: "uttarakhand", label: "Uttarakhand" },
  { key: "himachal", label: "Himachal Pradesh" },
];

export default function DestinationsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    destination: "",
    dates: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const list =
    filter === "all"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.state === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="pt-16 min-h-screen"
      style={{ background: "var(--ew-gray-lt)" }}
    >
      {/* Hero */}
      <div
        style={{ background: "var(--ew-red)" }}
        className="py-16 text-white text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest opacity-80">
            Explore India
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-3">
            Explore Himalayan Destinations
          </h1>
          <p className="max-w-xl mx-auto text-sm opacity-80">
            From spiritual towns to high-altitude valleys — discover the best of
            Uttarakhand and Himachal Pradesh.
          </p>
        </motion.div>
      </div>

      {/* Filter tabs */}
      <div className="bg-white py-4 shadow-sm sticky top-16 z-20">
        <div className="container mx-auto px-4 flex gap-3 justify-center flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
              style={
                filter === f.key
                  ? { background: "var(--ew-red)", color: "#fff" }
                  : {
                      background: "var(--ew-gray-lt)",
                      color: "var(--ew-text-lt)",
                    }
              }
              data-ocid={`destinations.filter.${f.key}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to="/destinations"
                className="group block bg-white rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all hover:-translate-y-1"
                data-ocid={`destination.card.${i + 1}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span
                    className="absolute top-3 left-3 text-xs font-bold px-2.5 py-0.5 rounded-full capitalize"
                    style={{
                      background: "var(--ew-red-lt)",
                      color: "var(--ew-red)",
                    }}
                  >
                    {dest.state === "uttarakhand"
                      ? "Uttarakhand"
                      : "Himachal Pradesh"}
                  </span>
                  <span
                    className="absolute top-3 right-3 text-xs font-bold px-2.5 py-0.5 rounded-full"
                    style={{ background: "var(--ew-orange)", color: "#fff" }}
                  >
                    {dest.trekCount} Treks
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="font-bold text-lg leading-tight">
                      {dest.name}
                    </p>
                  </div>
                </div>
                <div className="p-4">
                  <p
                    className="font-semibold text-sm mb-1"
                    style={{ color: "var(--ew-orange)" }}
                  >
                    {dest.tagline}
                  </p>
                  <p
                    className="text-xs line-clamp-2 mb-3"
                    style={{ color: "var(--ew-text-lt)" }}
                  >
                    {dest.description}
                  </p>
                  <span className="btn-secondary text-xs py-1.5 px-4">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Plan Your Trip Form */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--ew-red)" }}
            >
              Start Planning
            </span>
            <h2 className="section-title mt-2 block mx-auto">
              Plan Your Destination Trip
            </h2>
            <p className="mt-4 text-sm" style={{ color: "var(--ew-text-lt)" }}>
              Tell us where you want to go — EternaWings will create the perfect
              itinerary.
            </p>
          </motion.div>

          {submitted ? (
            <div
              className="rounded-2xl p-8 text-center"
              style={{
                background: "var(--ew-red-lt)",
                border: "1px solid var(--ew-red)",
              }}
              data-ocid="destinations.form.success_state"
            >
              <p className="text-3xl mb-3">🏔️</p>
              <h3
                className="font-bold text-xl mb-2"
                style={{ color: "var(--ew-text)" }}
              >
                Request Received!
              </h3>
              <p
                className="text-sm mb-5"
                style={{ color: "var(--ew-text-lt)" }}
              >
                Our travel experts at EternaWings will reach out with a
                personalized plan within 24 hours.
              </p>
              <a
                href="https://wa.me/919999999999?text=Hi%20EternaWings%2C%20I%20want%20to%20plan%20a%20Himalayan%20destination%20trip"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold px-6 py-3 rounded-full text-white transition-opacity hover:opacity-90"
                style={{ background: "#25D366" }}
                data-ocid="destinations.whatsapp_button"
              >
                💬 Continue on WhatsApp
              </a>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-6 shadow-card space-y-4"
              style={{ background: "var(--ew-gray-lt)" }}
              data-ocid="destinations.plan_form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dest-name"
                    className="block text-sm font-semibold mb-1"
                    style={{ color: "var(--ew-text)" }}
                  >
                    Your Name *
                  </label>
                  <input
                    id="dest-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Full name"
                    className="w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none"
                    style={{ border: "1px solid var(--ew-gray-mid)" }}
                    data-ocid="destinations.name.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dest-email"
                    className="block text-sm font-semibold mb-1"
                    style={{ color: "var(--ew-text)" }}
                  >
                    Email Address *
                  </label>
                  <input
                    id="dest-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    className="w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none"
                    style={{ border: "1px solid var(--ew-gray-mid)" }}
                    data-ocid="destinations.email.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dest-destination"
                    className="block text-sm font-semibold mb-1"
                    style={{ color: "var(--ew-text)" }}
                  >
                    Preferred Destination
                  </label>
                  <select
                    id="dest-destination"
                    value={formState.destination}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        destination: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none"
                    style={{ border: "1px solid var(--ew-gray-mid)" }}
                    data-ocid="destinations.destination.select"
                  >
                    <option value="">Select destination</option>
                    <optgroup label="Uttarakhand">
                      <option>Rishikesh</option>
                      <option>Auli</option>
                      <option>Chopta</option>
                      <option>Kedarnath</option>
                      <option>Badrinath</option>
                    </optgroup>
                    <optgroup label="Himachal Pradesh">
                      <option>Manali</option>
                      <option>Dharamsala / McLeod Ganj</option>
                      <option>Kasol</option>
                      <option>Spiti Valley</option>
                    </optgroup>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="dest-dates"
                    className="block text-sm font-semibold mb-1"
                    style={{ color: "var(--ew-text)" }}
                  >
                    Travel Dates
                  </label>
                  <input
                    id="dest-dates"
                    type="date"
                    value={formState.dates}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, dates: e.target.value }))
                    }
                    className="w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none"
                    style={{ border: "1px solid var(--ew-gray-mid)" }}
                    data-ocid="destinations.dates.input"
                  />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="btn-primary flex-1 justify-center"
                  data-ocid="destinations.plan.submit_button"
                >
                  Plan My Trip
                </button>
                <a
                  href="https://wa.me/919999999999?text=Hi%20EternaWings%2C%20I%20want%20to%20plan%20a%20Himalayan%20destination%20trip"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 font-bold py-2.5 rounded-full text-center flex items-center justify-center gap-2 text-white transition-opacity hover:opacity-90"
                  style={{ background: "#25D366" }}
                  data-ocid="destinations.whatsapp_button"
                >
                  💬 WhatsApp Us
                </a>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
