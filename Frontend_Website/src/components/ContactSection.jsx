import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, waLink } from "../data/company";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    message: "",
  });

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hello ${COMPANY.name}, I want a PCD Pharma Franchise.
Name: ${form.name}
Phone: ${form.phone}
City/State: ${form.city}
Requirement: ${form.message || "Please share catalogue and price list."}`;

    window.open(waLink(message), "_blank", "noreferrer");
  };

  const inputStyle =
    "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-brand-dark outline-none transition placeholder:text-stone-400 focus:border-brand-red focus:ring-2 focus:ring-brand-red/15";

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left info card */}
        <div className="flex flex-col justify-between rounded-3xl bg-brand-dark p-8 text-white lg:col-span-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-amber">
              Get In Touch
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold leading-tight">
              Ready to Start Your Pharma Business?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-300">
              Connect with our franchise desk for district availability,
              product catalogue, and wholesale net-rate details.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-center gap-4 text-sm font-medium text-stone-100 transition hover:text-brand-amber"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-amber">
                  <Phone size={18} />
                </span>
                {COMPANY.phone}
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-4 text-sm font-medium text-stone-100 transition hover:text-brand-amber"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-amber">
                  <Mail size={18} />
                </span>
                {COMPANY.email}
              </a>

              <div className="flex items-start gap-4 text-sm font-medium text-stone-100">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-amber">
                  <MapPin size={18} />
                </span>
                <span className="pt-1">{COMPANY.address}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5 text-xs text-stone-400">
            <p>{COMPANY.drugLicense}</p>
            <p className="mt-1">{COMPANY.gst}</p>
          </div>
        </div>

        {/* Right enquiry form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-stone-200 bg-[#FFFDF9] p-6 sm:p-9 lg:col-span-7"
        >
          <h3 className="font-display text-2xl font-extrabold text-brand-dark">
            Request Franchise Details
          </h3>
          <p className="mt-1.5 text-sm text-brand-muted">
            Fill out the form below to send your enquiry directly on WhatsApp.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-stone-600">
                Full Name *
              </label>
              <input
                required
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange("name")}
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-stone-600">
                Phone Number *
              </label>
              <input
                required
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={handleChange("phone")}
                className={inputStyle}
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-stone-600">
              City & State *
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Ludhiana, Punjab"
              value={form.city}
              onChange={handleChange("city")}
              className={inputStyle}
            />
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-stone-600">
              Requirement (Optional)
            </label>
            <textarea
              rows={4}
              placeholder="Tell us about your target area or product interests"
              value={form.message}
              onChange={handleChange("message")}
              className={`${inputStyle} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-whatsapp py-4 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-brand-whatsappDark"
          >
            Send Enquiry on WhatsApp
            <ArrowUpRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
