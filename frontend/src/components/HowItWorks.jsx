import {
  UserPlus,
  LayoutDashboard,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Register your account and set up your farm profile with your farm name and basic details.",
  },
  {
    number: "02",
    icon: LayoutDashboard,
    title: "Set Up Your Farm",
    description:
      "Add your farming activities, including crop production, livestock and poultry. Manage everything from one account.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Record & Monitor",
    description:
      "Record daily activities, expenses, income, inventory and production. Review your records and track farm performance.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#F8FAF8] py-20 sm:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADING */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-2 rounded-full text-xs font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-brand-500"></span>
            GET STARTED IN THREE STEPS
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-heading mt-5 tracking-tight">
            Managing Your Farm
            <span className="block text-brand-500">Made Simple.</span>
          </h2>

          <p className="text-muted text-sm sm:text-base leading-relaxed mt-5">
            Get your farm organised and keep all your important records in one
            place. Getting started is simple.
          </p>
        </div>

        {/* STEPS */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="bg-white border border-border rounded-2xl p-7 h-full hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5 transition-all duration-300">
                  <div className="flex items-center justify-between mb-7">
                    <div className="w-14 h-14 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center">
                      <Icon size={26} />
                    </div>

                    <span className="text-3xl font-extrabold text-brand-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-heading mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index !== steps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-5 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-brand-500 text-white items-center justify-center shadow-lg">
                    <ArrowRight size={18} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="text-center mt-14">
          <a
            href="/register"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-700 text-white px-6 py-3.5 rounded-xl text-sm font-semibold shadow-lg shadow-brand-500/20 transition"
          >
            Create Your Farm Account
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
