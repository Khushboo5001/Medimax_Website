import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const STEPS = [
  {
    number: "01",
    title: "Send Your Enquiry",
    description:
      "Share your name, phone number, and preferred district or city with our team.",
  },
  {
    number: "02",
    title: "Review Product List",
    description:
      "Receive our complete net-rate price list, product catalogue, and area availability.",
  },
  {
    number: "03",
    title: "Verify Documents",
    description:
      "Submit your Wholesale Drug License and GST registration details for onboarding.",
  },
  {
    number: "04",
    title: "Start Distribution",
    description:
      "Place your first order, receive promotional material, and launch in your territory.",
  },
];

export default function FranchiseProcess() {
  return (
    <section id="process" className="bg-brand-dark py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-amber">
              Simple Onboarding
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold sm:text-4xl">
              How to Start Your PCD Franchise
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
              Four straightforward steps to become an authorized franchise
              partner with Medimax Pharmaceutical.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-sm font-extrabold text-brand-dark transition hover:bg-amber-400"
          >
            Start Application
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-amber/60"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red font-display text-base font-extrabold text-white">
                {step.number}
              </span>
              <h3 className="font-display mt-5 text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
