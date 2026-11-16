import { useState, useEffect } from "react";
import {
  ArrowRight,
  Leaf,
  TrendingUp,
  Sprout,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import image1 from "../../assets/hero/image1.jpg";
import image2 from "../../assets/hero/image2.jpg";
import image3 from "../../assets/hero/image3.jpg";
import image4 from "../../assets/hero/image4.jfif";
import image5 from "../../assets/hero/image5.jpeg";
import image6 from "../../assets/hero/image6.jfif";
import image7 from "../../assets/hero/image7.jpeg";
import image8 from "../../assets/hero/image8.jpeg";
import image9 from "../../assets/hero/image9.jpeg";
import image10 from "../../assets/hero/image10.jpg";

const slides = [
  {
    image: image1,
    title: "Crop Farming",
    subtitle: "Keep records of planting, treatments, harvests and sales.",
  },
  {
    image: image2,
    title: "Cattle Farming",
    subtitle: "Track your cattle, breeding, health and production records.",
  },
  {
    image: image3,
    title: "Sheep and Goat Farming",
    subtitle: "Keep animal records, health histories and production details.",
  },
  {
    image: image4,
    title: "Poultry Farming",
    subtitle: "Record birds, eggs, feed, vaccinations and sales.",
  },
  {
    image: image5,
    title: "Pig Farming",
    subtitle: "Manage livestock records, expenses and production.",
  },
  {
    image: image6,
    title: "Agricultural Machinery",
    subtitle: "Keep track of farm equipment and related expenses.",
  },
  {
    image: image7,
    title: "Irrigation Systems",
    subtitle: "Record farm activities and resource usage.",
  },
  {
    image: image8,
    title: "Fresh Farm Produce",
    subtitle: "Track harvested produce, stock and sales.",
  },
  {
    image: image9,
    title: "Farm Harvesting",
    subtitle: "Keep harvest records and monitor production.",
  },
  {
    image: image10,
    title: "Greenhouse Farming",
    subtitle: "Organise your greenhouse activities and production records.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const previousSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section
      id="home"
      className="min-h-[calc(100svh-90px)] lg:h-[calc(100svh-90px)] lg:min-h-[620px] flex items-center px-5 sm:px-8 lg:px-12 py-8 lg:py-3 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-3 py-1.5 rounded-full text-[11px] font-semibold mb-5">
              <Leaf size={14} />
              FARM RECORDS & MANAGEMENT
            </div>

            <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.15rem] font-extrabold leading-[1.08] tracking-tight text-heading">
              Your Entire Farm.
              <span className="block text-brand-500">Every Record.</span>
              <span className="text-harvest-500">One Platform.</span>
            </h1>

            <p className="mt-5 text-muted text-sm lg:text-[15px] leading-relaxed max-w-xl">
              Keep all your farm records in one place. Track activities,
              expenses, income, inventory and production across crops, livestock
              and poultry.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href="/register"
                className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-700 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-brand-500/20 transition"
              >
                Get Started
                <ArrowRight size={17} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 border border-border bg-white hover:bg-brand-50 text-heading px-5 py-3 rounded-xl text-sm font-semibold transition"
              >
                Explore Features
              </a>
            </div>

            {/* TRUST POINTS */}
            <div className="flex flex-wrap gap-8 mt-7 pt-5 border-t border-border">
              <div>
                <h3 className="text-xl font-extrabold text-brand-500">
                  All-in-One
                </h3>
                <p className="text-[10px] text-muted font-medium mt-1">
                  FARM RECORDS
                </p>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-harvest-500">
                  24/7
                </h3>
                <p className="text-[10px] text-muted font-medium mt-1">
                  ACCESS YOUR RECORDS
                </p>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-brand-500">
                  Africa
                </h3>
                <p className="text-[10px] text-muted font-medium mt-1">
                  BUILT FOR FARMERS
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative min-w-0 lg:ml-2">
            {/* IMAGE SLIDESHOW */}
            <div className="rounded-3xl overflow-hidden shadow-floating h-[320px] sm:h-[380px] lg:h-[410px] relative group bg-brand-100">
              <img
                key={currentSlide}
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover transition-opacity duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent"></div>

              {/* IMAGE TEXT */}
              <div className="absolute bottom-12 left-6 sm:left-8 text-white">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-white/80">
                  BIGFREE AGRI PLATFORM
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold mt-1">
                  {slides[currentSlide].title}
                </h3>
                <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-sm">
                  {slides[currentSlide].subtitle}
                </p>
              </div>

              {/* PREVIOUS BUTTON */}
              <button
                onClick={previousSlide}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-brand-700 flex items-center justify-center shadow-lg opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition"
              >
                <ChevronLeft size={21} />
              </button>

              {/* NEXT BUTTON */}
              <button
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-brand-700 flex items-center justify-center shadow-lg opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition"
              >
                <ChevronRight size={21} />
              </button>

              {/* SLIDE INDICATORS */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center justify-center gap-1.5 z-20">
                {slides.map((slide, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${currentSlide === index ? "w-6 bg-white" : "w-1.5 bg-white/60 hover:bg-white"}`}
                  />
                ))}
              </div>

              {/* SLIDE COUNTER */}
              <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm text-white text-[10px] font-semibold px-3 py-1.5 rounded-full">
                {currentSlide + 1} / {slides.length}
              </div>
            </div>

            {/* FLOATING CARD 1 */}
            <div className="absolute -left-4 top-10 bg-white rounded-xl p-3.5 shadow-floating w-44 hidden sm:block">
              <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center mb-2">
                <Sprout className="text-brand-600" size={19} />
              </div>
              <h3 className="font-bold text-heading text-sm">Farm Records</h3>
              <p className="text-[11px] text-muted mt-1 leading-relaxed">
                Organise crops, livestock and daily farm activities.
              </p>
            </div>

            {/* FLOATING CARD 2 */}
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 bg-brand-500 rounded-xl p-3.5 shadow-floating w-40 hidden sm:block">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-2">
                <BarChart3 className="text-white" size={20} />
              </div>
              <h3 className="font-bold text-white text-sm">Farm Reports</h3>
              <p className="text-[11px] text-green-50 mt-1 leading-relaxed">
                Monitor production and farm performance.
              </p>
            </div>

            {/* FLOATING CARD 3 */}
            <div className="absolute -bottom-12  left-6 bg-white rounded-xl p-3.5 shadow-floating w-48 hidden sm:block">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-yellow-50 flex items-center justify-center">
                  <TrendingUp className="text-harvest-500" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-heading text-xs">
                    Financial Records
                  </h3>
                  <p className="text-[10px] text-muted mt-1">
                    Track income and expenses
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
