"use client";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ width: "100vw", marginLeft: "calc(-50vw + 50%)" }}
    >
      {/* Background video — no logo watermark, just pure video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,15,8,0.5) 0%, rgba(5,15,8,0.25) 50%, rgba(5,15,8,0.7) 100%)",
          }}
        />

        {/* Gold bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, var(--gold-500), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase mb-8 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          style={{
            background: "rgba(201,151,58,0.15)",
            border: "1px solid rgba(201,151,58,0.4)",
            color: "var(--gold-300)",
            transitionDelay: "0.1s",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--gold-400)" }} />
          Fondée en 1980 · Abidjan, Côte d&apos;Ivoire
        </div>

        {/* Headline */}
        <h1
          className={`text-white leading-tight mb-6 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 600,
            transitionDelay: "0.25s",
            textShadow: "0 4px 32px rgba(0,0,0,0.4)",
          }}
        >
          Gestion et Location
          <br />
          <em style={{ color: "var(--gold-300)", fontStyle: "italic" }}>
            d&apos;Appartements
          </em>{" "}
          à Abidjan
        </h1>

        {/* Subtext */}
        <p
          className={`text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{
            color: "rgba(255,255,255,0.8)",
            transitionDelay: "0.4s",
            lineHeight: 1.8,
          }}
        >
          Depuis 1980, nous gérons et valorisons votre patrimoine immobilier
          avec expertise et confiance au cœur de la Côte d&apos;Ivoire.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.55s" }}
        >
          <a
            href="#properties"
            className="px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "var(--gold-500)",
              color: "white",
              boxShadow: "0 8px 32px rgba(201,151,58,0.35)",
            }}
          >
            Voir nos biens
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1.5px solid rgba(255,255,255,0.35)",
              color: "white",
              backdropFilter: "blur(8px)",
            }}
          >
            Nous contacter
          </a>
        </div>

        {/* Stats */}
        <div
          className={`flex justify-center gap-12 mt-20 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.7s" }}
        >
          {[
            { value: "40+", label: "Années d'expérience" },
            { value: "200+", label: "Biens gérés" },
            { value: "500+", label: "Clients satisfaits" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-3xl font-semibold"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold-300)" }}
              >
                {s.value}
              </div>
              <div className="text-xs tracking-wide mt-1" style={{ color: "rgba(255,255,255,0.55)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce"
        style={{ color: "rgba(255,255,255,0.45)" }}
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}