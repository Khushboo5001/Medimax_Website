import {
  BadgePercent,
  FileCheck2,
  Headset,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";

const BENEFITS = [
  {
    icon: MapPin,
    title: "Exclusive Monopoly Rights",
    description:
      "Operate freely in your assigned district or area with zero internal competition.",
  },
  {
    icon: ShieldCheck,
    title: "WHO-GMP Quality Standards",
    description:
      "Every batch is manufactured in certified facilities with proper quality testing.",
  },
  {
    icon: Headset,
    title: "Promotional & MR Support",
    description:
      "Visual aids, product catalogues, reminder cards, and sample kits to help you sell.",
  },
  {
    icon: Truck,
    title: "Fast & Reliable Dispatch",
    description:
      "Consistent stock availability with safe packaging and timely transport delivery.",
  },
  {
    icon: BadgePercent,
    title: "Attractive Profit Margins",
    description:
      "Competitive net rates and promotional schemes built for sustainable partner growth.",
  },
  {
    icon: FileCheck2,
    title: "100% Transparent Billing",
    description:
      "Clean GST invoicing, valid Drug License compliance, and clear business terms.",
  },
];

export default function WhyPartner() {
  return (
    <section id="why-us" className="bg-[#FFF8F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-red">
            Why Partner With Us
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-brand-dark sm:text-4xl">
            Built for Long-Term Franchise Success
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            We support our franchise associates with reliable supply, strong
            margins, and complete marketing backup.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-brand-red/40 hover:shadow-md"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-red text-white shadow-sm">
                  <Icon size={22} />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
