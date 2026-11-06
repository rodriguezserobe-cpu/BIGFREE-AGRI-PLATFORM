import { Check, Sprout, Tractor, Building2, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "75",
    description: "For small-scale farmers getting organised.",
    icon: Sprout,
    features: [
      "Crop farming records",
      "Livestock and poultry records",
      "Income and expense tracking",
      "Basic inventory management",
      "Basic farm reports",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "145",
    description: "For growing farms managing multiple activities.",
    icon: Tractor,
    features: [
      "Everything in Starter",
      "Multiple farming activities",
      "Disease and treatment history",
      "Employee records",
      "Advanced financial tracking",
      "Detailed farm reports",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: "250",
    description: "For large and commercial farming operations.",
    icon: Building2,
    features: [
      "Everything in Professional",
      "Multiple farms under one account",
      "Advanced farm analytics",
      "Detailed production reports",
      "Expanded employee management",
      "Priority support",
    ],
    popular: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="bg-[#F8FAF8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF5EF] px-4 py-2 text-sm font-semibold text-[#138447]">
            <Sprout size={16} />
            SIMPLE & AFFORDABLE PRICING
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-[#17251E] sm:text-4xl">
            Choose the Right Plan for Your Farm
          </h2>

          <p className="mt-4 text-base leading-7 text-[#718078]">
            Affordable plans designed to help farmers manage their operations,
            organise records and understand their farm performance.
          </p>

          <p className="mt-3 text-sm font-semibold text-[#138447]">
            All prices are in Lesotho Loti (M).
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  plan.popular
                    ? "border-[#138447] bg-white shadow-lg shadow-[#138447]/10"
                    : "border-gray-200 bg-white shadow-sm"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#138447] px-5 py-2 text-xs font-bold text-white">
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5EF] text-[#138447]">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#17251E]">
                  {plan.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-[#718078]">
                  {plan.description}
                </p>

                <div className="mt-6 border-b border-gray-100 pb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-[#138447]">M</span>
                    <span className="text-4xl font-extrabold text-[#17251E]">
                      {plan.price}
                    </span>
                    <span className="text-sm text-[#718078]">/ month</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="mb-5 mt-6 text-sm font-bold text-[#17251E]">
                    What's included:
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#526158]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[#138447]">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="/register"
                  className={`mt-9 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${
                    plan.popular
                      ? "bg-[#138447] text-white hover:bg-[#0F6D39]"
                      : "border border-[#138447] text-[#138447] hover:bg-[#EAF5EF]"
                  }`}
                >
                  Get Started
                  <ArrowRight size={17} />
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-[#718078]">
          Need a different plan? Contact our team to discuss your farm's needs.
        </p>
      </div>
    </section>
  );
}

export default Pricing;
