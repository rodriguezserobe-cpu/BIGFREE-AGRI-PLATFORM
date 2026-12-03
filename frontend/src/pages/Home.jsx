import { useLocation } from "react-router-dom";

import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import Pricing from "../components/home/Pricing";
import About from "../components/home/About";
import Footer from "../components/home/Footer";

import Register from "./Register";
import Login from "./Login";

export default function Home() {
  const location = useLocation();

  const showRegister = location.pathname === "/register";
  const showLogin = location.pathname === "/login";

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* HOMEPAGE */}
      <div className="w-full min-h-screen">
        <Navbar />

        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <Pricing />
          <About />
          <Footer />
        </main>
      </div>

      {/* REGISTER - SLIDES IN FROM THE RIGHT */}
      <div
        className={`fixed inset-0 z-[100] w-full h-screen bg-white transition-transform duration-700 ease-in-out ${
          showRegister ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          pointerEvents: showRegister ? "auto" : "none",
        }}
      >
        {showRegister && <Register />}
      </div>

      {/* LOGIN - SLIDES IN FROM THE LEFT */}
      <div
        className={`fixed inset-0 z-[100] w-full h-screen bg-white transition-transform duration-700 ease-in-out ${
          showLogin ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          pointerEvents: showLogin ? "auto" : "none",
        }}
      >
        {showLogin && <Login />}
      </div>
    </div>
  );
}
