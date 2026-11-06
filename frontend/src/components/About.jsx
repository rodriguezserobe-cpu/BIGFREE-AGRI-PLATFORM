import { Leaf, Target, Globe2 } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-20 sm:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* LEFT CONTENT */}
        <div>
          <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-2 rounded-full text-xs font-bold tracking-wide">
            <Leaf size={14} />
            ABOUT BIGFREE AGRI PLATFORM
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-heading mt-6 leading-tight">
            Bringing All Your
            <span className="block text-brand-500">Farm Records Together.</span>
          </h2>

          <p className="text-muted text-sm sm:text-base leading-relaxed mt-6">
            BIGFREE AGRI PLATFORM is a digital farm management and
            record-keeping platform designed to help farmers organise and manage
            their farming businesses in one place.
          </p>

          <p className="text-muted text-sm sm:text-base leading-relaxed mt-4">
            Whether you manage crops, livestock, poultry or multiple farming
            activities, our platform helps you keep track of operations,
            finances, inventory, production and important farm records.
          </p>

          <a
            href="/register"
            className="inline-flex items-center gap-2 mt-7 bg-brand-500 hover:bg-brand-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
          >
            Join BIGFREE AGRI
            <Globe2 size={17} />
          </a>
        </div>

        {/* RIGHT CONTENT */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-7 sm:col-span-2">
            <div className="w-12 h-12 rounded-xl bg-brand-500 text-white flex items-center justify-center mb-5">
              <Target size={25} />
            </div>
            <h3 className="text-xl font-bold text-heading mb-3">Our Mission</h3>
            <p className="text-sm text-muted leading-relaxed">
              To make farm record-keeping and management easier, helping farmers
              organise their operations and make informed business decisions.
            </p>
          </div>

          <div className="bg-[#F8FAF8] border border-border rounded-2xl p-6">
            <h3 className="text-lg font-bold text-heading mb-3">
              One Platform
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Manage different farming activities from one account.
            </p>
          </div>

          <div className="bg-[#F8FAF8] border border-border rounded-2xl p-6">
            <h3 className="text-lg font-bold text-heading mb-3">
              Across Africa
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Built with the needs of African farmers in mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
