import {
  ClipboardList,
  Wallet,
  Warehouse,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: ClipboardList,
    title: "Farm Records",
    description:
      "Keep organised records of crop production, livestock, poultry, planting, harvesting, treatments and daily farm activities.",
    number: "01",
  },
  {
    icon: Wallet,
    title: "Financial Tracking",
    description:
      "Record farm expenses, sales and income. Monitor your spending and understand how your farming business is performing.",
    number: "02",
  },
  {
    icon: Warehouse,
    title: "Inventory Management",
    description:
      "Keep track of seeds, fertilisers, chemicals, animal feed, medicines, equipment and other farm supplies.",
    number: "03",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description:
      "View organised farm reports and analyse production, expenses, income and overall farm performance.",
    number: "04",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-white py-20 sm:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADING */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-2 rounded-full text-xs font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-brand-500"></span>
            EVERYTHING IN ONE PLACE
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-heading mt-5 tracking-tight">
            Everything Your Farm Needs.
            <span className="block text-brand-500">One Simple Platform.</span>
          </h2>

          <p className="text-muted text-sm sm:text-base leading-relaxed mt-5">
            Manage your farm operations, finances, inventory and records from
            one organised platform. Know what's happening across your entire
            farm.
          </p>
        </div>

        {/* FEATURE CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group relative bg-[#F8FAF8] border border-border rounded-2xl p-6 hover:bg-white hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-7">
                  <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                    <Icon size={23} />
                  </div>

                  <span className="text-sm font-bold text-brand-200">
                    {feature.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-heading mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>

                <div className="flex justify-end mt-6">
                  <ArrowUpRight
                    size={19}
                    className="text-brand-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-12 bg-brand-50 border border-brand-100 rounded-2xl px-6 py-7 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-heading">
              One farm. Multiple activities. All your records.
            </h3>
            <p className="text-sm text-muted mt-2">
              Manage crops, livestock and poultry under one farm account.
            </p>
          </div>

          <a
            href="/register"
            className="shrink-0 inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
          >
            Get Started
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
