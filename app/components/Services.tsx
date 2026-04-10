"use client";
import { useEffect, useRef } from "react";
import {
  Building2,
  KeyRound,
  Wrench,
  Droplets,
  PaintBucket,
  Hammer,
  Grid3X3,
  ChevronRight,
} from "lucide-react";

const mainServices = [
  {
    icon: Building2,
    title: "Gestion Immobilière",
    description:
      "Administration complète de vos propriétés : collecte des loyers, entretien, relations locataires et reporting financier mensuel.",
    color: "var(--green-600)",
  },
  {
    icon: KeyRound,
    title: "Location d'Appartements",
    description:
      "Sélection rigoureuse des locataires, rédaction des baux, état des lieux et accompagnement tout au long de la location.",
    color: "var(--green-600)",
  },
  {
    icon: Wrench,
    title: "Rénovation Complète",
    description:
      "Travaux de rénovation de A à Z avec des artisans qualifiés pour valoriser et moderniser votre bien immobilier.",
    color: "var(--gold-600)",
  },
];

const renovationServices = [
  { icon: Droplets, label: "Plomberie", desc: "Installation et réparation" },
  { icon: PaintBucket, label: "Peinture", desc: "Intérieur & extérieur" },
  { icon: Hammer, label: "Maçonnerie", desc: "Gros œuvre & finitions" },
  { icon: Grid3X3, label: "Carrelage", desc: "Pose et jointoiement" },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--green-900)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="reveal text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--gold-400)" }}
          >
            Ce que nous faisons
          </div>
          <h2
            className="reveal text-5xl md:text-6xl font-semibold leading-tight text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Nos Services
          </h2>
          <p
            className="reveal mt-4 text-base max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}
          >
            Une offre complète pour gérer, louer et rénover votre patrimoine
            immobilier à Abidjan.
          </p>
        </div>

        {/* Main service cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {mainServices.map(({ icon: Icon, title, description, color }, i) => (
            <div
              key={title}
              className={`reveal reveal-delay-${i + 1} group p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 cursor-default`}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                style={{ background: color }}
              >
                <Icon size={24} color="white" />
              </div>
              <h3
                className="text-2xl font-semibold text-white mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}
              >
                {description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 text-sm font-medium transition-colors duration-200"
                style={{ color: "var(--gold-400)" }}
              >
                En savoir plus <ChevronRight size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* Renovation sub-services */}
        <div
          className="reveal rounded-2xl p-8"
          style={{
            background: "rgba(201,151,58,0.08)",
            border: "1px solid rgba(201,151,58,0.2)",
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
            <div>
              <div
                className="text-xs font-semibold tracking-widest uppercase mb-2"
                style={{ color: "var(--gold-400)" }}
              >
                Inclus dans Rénovation
              </div>
              <h3
                className="text-3xl font-semibold text-white"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Nos corps de métier
              </h3>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {renovationServices.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 hover:bg-white/5"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(201,151,58,0.15)" }}
                >
                  <Icon size={18} style={{ color: "var(--gold-300)" }} />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{label}</div>
                  <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
