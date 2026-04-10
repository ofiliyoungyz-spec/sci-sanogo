"use client";
import { useEffect, useRef } from "react";
import {
  Clock,
  MapPin,
  Star,
  Layers,
} from "lucide-react";

const reasons = [
  {
    icon: Clock,
    title: "40+ Ans d'Expérience",
    description:
      "Depuis 1980, nous avons géré des centaines de propriétés et accompagné des milliers de familles dans leurs projets immobiliers à Abidjan.",
    number: "01",
  },
  {
    icon: MapPin,
    title: "Expert du Marché Local",
    description:
      "Notre connaissance intime du marché immobilier d'Abidjan — quartier par quartier — vous donne un avantage décisif pour vos investissements.",
    number: "02",
  },
  {
    icon: Star,
    title: "Service d'Excellence",
    description:
      "Notre engagement : des standards professionnels élevés, une communication transparente et un suivi rigoureux de chaque bien confié.",
    number: "03",
  },
  {
    icon: Layers,
    title: "Solution Tout-en-Un",
    description:
      "Gestion, location ET rénovation sous un même toit. Un seul interlocuteur pour toutes vos problématiques immobilières.",
    number: "04",
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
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
      id="why-us"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left sticky column */}
          <div className="lg:col-span-2">
            <div
              className="reveal text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--gold-500)" }}
            >
              Pourquoi nous choisir
            </div>
            <h2
              className="reveal text-5xl md:text-6xl font-semibold leading-tight mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              La référence
              <br />
              <em style={{ color: "var(--green-600)" }}>immobilière</em>
              <br />
              d&apos;Abidjan
            </h2>
            <p
              className="reveal text-base leading-relaxed mb-10"
              style={{ color: "var(--text-muted)" }}
            >
              Choisir S.C.I. SANOGO, c&apos;est opter pour la sérénité. Notre
              réputation est bâtie sur des décennies de confiance et de
              résultats concrets.
            </p>

            {/* Big stat */}
            <div
              className="reveal p-8 rounded-2xl relative overflow-hidden"
              style={{ background: "var(--green-800)" }}
            >
              <div
                className="absolute top-0 right-0 text-[120px] font-bold leading-none select-none pointer-events-none opacity-5"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "var(--gold-300)",
                  top: "-20px",
                  right: "-10px",
                }}
              >
                40
              </div>
              <div
                className="text-6xl font-bold text-white mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                4.6
                <span
                  className="text-3xl"
                  style={{ color: "var(--gold-400)" }}
                >
                  /5
                </span>
              </div>
              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={16}
                    fill={s <= 4 ? "var(--gold-400)" : "none"}
                    color={s <= 5 ? "var(--gold-400)" : "rgba(255,255,255,0.2)"}
                  />
                ))}
              </div>
              <div
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                Note moyenne client · Plus de 500 avis
              </div>
            </div>
          </div>

          {/* Right reasons */}
          <div className="lg:col-span-3 space-y-4">
            {reasons.map(({ icon: Icon, title, description, number }, i) => (
              <div
                key={title}
                className={`reveal reveal-delay-${i + 1} group flex gap-6 p-6 rounded-2xl transition-all duration-300 hover:shadow-lg cursor-default`}
                style={{
                  background: "white",
                  border: "1px solid var(--gold-100)",
                }}
              >
                <div className="flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ background: "var(--green-700)" }}
                  >
                    <Icon size={20} color="var(--gold-300)" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className="text-xl font-semibold"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {title}
                    </h3>
                    <span
                      className="text-xs font-bold"
                      style={{ color: "var(--gold-300)" }}
                    >
                      {number}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
