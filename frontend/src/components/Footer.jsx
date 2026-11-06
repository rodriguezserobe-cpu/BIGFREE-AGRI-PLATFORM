import { Leaf, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
];

export default function Footer() {
  return (
    <footer className="bg-[#123A2B] text-white px-5 sm:px-8 lg:px-12 pt-16 pb-7">
      <div className="max-w-7xl mx-auto">
        {/* MAIN FOOTER */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-brand-500 flex items-center justify-center">
                <Leaf size={25} className="text-white" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold tracking-wide">
                  BIGFREE
                </h2>
                <p className="text-[10px] text-green-200 font-semibold tracking-[0.2em]">
                  AGRI PLATFORM
                </p>
              </div>
            </a>

            <p className="text-sm text-green-100/70 leading-relaxed max-w-md mt-5">
              Your entire farm. Every record. One platform. Organise your farm
              activities, finances, inventory and production in one place.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-bold text-base mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-green-100/70 hover:text-white transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ACCOUNT */}
          <div>
            <h3 className="font-bold text-base mb-5">Your Account</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/login"
                  className="text-sm text-green-100/70 hover:text-white transition"
                >
                  Sign In
                </a>
              </li>
              <li>
                <a
                  href="/register"
                  className="text-sm text-green-100/70 hover:text-white transition"
                >
                  Create Account
                </a>
              </li>
            </ul>

            <a
              href="/register"
              className="inline-flex items-center gap-2 mt-6 bg-brand-500 hover:bg-brand-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition"
            >
              Get Started
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6">
          <p className="text-xs text-green-100/60 text-center sm:text-left">
            © {new Date().getFullYear()} BIGFREE AGRI PLATFORM. All rights
            reserved.
          </p>
          <p className="text-xs text-green-100/60">
            Built for farmers across Africa.
          </p>
        </div>
      </div>
    </footer>
  );
}
