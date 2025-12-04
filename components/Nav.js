"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function Nav() {
  useEffect(() => {
    
    const style = document.createElement("style");
    style.innerHTML = `
      .pulse {
        animation: pulsePop 0.45s ease-out;
      }
      @keyframes pulsePop {
        0% { transform: scale(1); }
        40% { transform: scale(1.15); }
        100% { transform: scale(1); }
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <nav className="py-6 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* LOGO AREA */}
        <div
          id="logoPulse"
          className="
            relative flex items-center gap-3 cursor-pointer select-none
            transition-all duration-300 hover:scale-[1.03]
          "
          onClick={() => {
            const el = document.getElementById("logoPulse");
            el.classList.remove("pulse");
            void el.offsetWidth;
            el.classList.add("pulse");
          }}
        >
          
          <div
            className="
              absolute -inset-3 bg-white/10 blur-2xl rounded-full
              opacity-40 group-hover:opacity-60 transition-all duration-500
            "
          ></div>

          {/* Logo Box */}
          <div
            className="
              relative w-10 h-10 rounded-lg
              bg-gradient-to-br from-[#7c5cff] to-[#4cc6f0]
              flex items-center justify-center
              font-bold text-black
              shadow-lg shadow-[#7c5cff55]
              transition-all duration-300
              hover:shadow-[#4cc6f055]
            "
          >
            A
          </div>

          {/* Logo Text */}
          <div
            className="
              relative font-semibold tracking-tight text-white
              transition-all duration-300
              hover:text-gray-200
            "
          >
            AutobotWA
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">

          <a href="#features" className="nav-link">Features</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#contact" className="nav-link">Contact</a>

          {/* SIGN-IN BUTTON */}
          <button
            className="
              px-5 py-2 rounded-lg border border-white/20
              hover:bg-white/[0.06] hover:border-white/40
              transition-all duration-300
            "
          >
            Sign in
          </button>
        </div>
      </div>
    </nav>
  );
}
