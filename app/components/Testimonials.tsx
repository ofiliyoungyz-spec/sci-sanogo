"use client";
import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Koné Aminata",
    role: "Propriétaire · Cocody",
    text: "S.C.I. SANOGO gère mes appartements depuis 8 ans avec un sérieux exemplaire. Les loyers sont versés à temps, les locataires bien sélectionnés. Je recommande sans hésitation.",
    rating: 5,
    initials: "KA",
  },
  {
    name: "Bamba Seydou",
    role: "Locataire · Plateau",
    text: "Processus de location transparent et rapide. L'équipe est professionnelle et réactive. Mon appartement était parfaitement entretenu à mon arrivée. Très satisfait.",
    rating: 5,
    initials: "BS",
  },
  {
    name: "Kouassi Marie-France",
    role: "Cliente rénovation · Marcory",
    text: "Rénovation complète de ma villa en 3 mois chrono. Travaux impeccables — carrelage, peinture, plomberie — dans les délais et le budget convenus. Bravo à toute l'équipe.",
    rating: 5,
    initials: "KM",
  },
  {
    name: "Diabaté Ibrahim",
    role: "Investisseur immobilier",
    text: "Je leur confie l'ensemble de mon patrimoine immobilier à Abidjan. Leur connaissance du marché local est inégalée. Partenaire indispensable pour tout investisseur sérieux.",
    rating: 4,
    initials: "DI",
  },
  {
    name: "Yao Constance",
    role: "Locataire · Yopougon",
    text: "Recherche d'appartement facilitée, contrat clair et accompagnement tout au long de la location. Une agence à l'écoute qui prend vraiment soin de ses clients.",
    rating: 5,
    initials: "YC",
  },
  {
    name: "Touré Abdoulaye",
    role: "Propriétaire · Deux-Plateaux",
    text: "Excellente gestion de mes deux propriétés depuis 2019. Reportings mensuels détaillés, zéro impayé en 5 ans. La confiance est totalement méritée.",
    rating: 5,
    initials: "TA",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 90);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--warm-gray)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="reveal text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--gold-500)" }}
          >
            Ce que disent nos clients
          </div>
          <h2
            className="reveal text-5xl md:text-6xl font-semibold"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Témoignages
          </h2>

          {/* Rating summary */}
          <div
            className="reveal inline-flex items-center gap-4 mt-8 px-8 py-4 rounded-2xl"
            style={{
              background: "var(--green-800)",
            }}
          >
            <div>
              <div
                className="text-5xl font-bold text-white"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                4.6
              </div>
              <div
                className="text-xs"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                sur 5
              </div>
            </div>
            <div
              className="w-px h-12"
              style={{ background: "rgba(255,255,255,0.15)" }}
            />
            <div>
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4].map((s) => (
                  <Star key={s} size={18} fill="var(--gold-400)" color="var(--gold-400)" />
                ))}
                <Star
                  size={18}
                  fill="none"
                  color="var(--gold-400)"
                  strokeWidth={1.5}
                />
              </div>
              <div
                className="text-xs"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                500+ avis clients
              </div>
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative p-6 rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              style={{ border: "1px solid rgba(201,151,58,0.12)" }}
            >
              {/* Quote icon */}
              <div className="absolute top-5 right-5 opacity-8">
                <Quote size={32} style={{ color: "var(--gold-200)" }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={13}
                    fill={s <= t.rating ? "var(--gold-400)" : "none"}
                    color={
                      s <= t.rating
                        ? "var(--gold-400)"
                        : "rgba(201,151,58,0.3)"
                    }
                  />
                ))}
              </div>

              {/* Text */}
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "var(--text-muted)", lineHeight: 1.8 }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                  style={{ background: "var(--green-600)" }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
