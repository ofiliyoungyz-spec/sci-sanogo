"use client";
import { useEffect, useRef } from "react";
import { Shield, Award, Users } from "lucide-react";

export default function About() {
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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              {/* Replace with /images/about.jpg */}
              <img
                src="/images/about.jpg"
                alt="S.C.I. SANOGO immeuble Abidjan"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const el = e.target as HTMLImageElement;
                  el.style.display = "none";
                }}
              />
              {/* Fallback bg */}
              <div
                className="absolute inset-0 -z-10"
                style={{
                  background:
                    "linear-gradient(135deg, var(--green-700) 0%, var(--green-900) 100%)",
                }}
              />
              {/* Year badge */}
              <div
                className="absolute bottom-6 left-6 px-5 py-4 rounded-xl"
                style={{
                  background: "rgba(10,31,15,0.85)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(201,151,58,0.3)",
                }}
              >
                <div
                  className="text-5xl font-bold leading-none"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "var(--gold-400)",
                  }}
                >
                  1980
                </div>
                <div
                  className="text-xs tracking-widest uppercase mt-1"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  Année de fondation
                </div>
              </div>
            </div>
            {/* Decorative border */}
            <div
              className="absolute -bottom-4 -right-4 w-3/4 h-3/4 rounded-2xl -z-10"
              style={{ border: "2px solid var(--gold-500)", opacity: 0.25 }}
            />
          </div>

          {/* Text column */}
          <div>
            <div
              className="reveal text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--gold-500)" }}
            >
              Notre histoire
            </div>
            <h2
              className="reveal font-display text-5xl md:text-6xl font-semibold leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Plus de quatre décennies
              <br />
              <em style={{ color: "var(--green-600)" }}>d&apos;excellence</em>
            </h2>
            <p
              className="reveal text-base leading-relaxed mb-5"
              style={{ color: "var(--text-muted)" }}
            >
              Fondée en 1980 à Abidjan, S.C.I. SANOGO est une référence de la
              gestion immobilière en Côte d&apos;Ivoire. Depuis plus de quatre
              décennies, notre entreprise familiale s&apos;est bâtie sur des
              valeurs inébranlables : la confiance, l&apos;intégrité et le service
              d&apos;excellence.
            </p>
            <p
              className="reveal text-base leading-relaxed mb-10"
              style={{ color: "var(--text-muted)" }}
            >
              Nous gérons un portefeuille diversifié de propriétés résidentielles
              et commerciales à travers Abidjan, tout en offrant des services
              complets de rénovation. Notre connaissance approfondie du marché
              local et notre réseau solide font de nous le partenaire immobilier
              de confiance de centaines de familles ivoiriennes.
            </p>

            {/* Pillars */}
            <div className="reveal grid grid-cols-3 gap-4">
              {[
                {
                  icon: Shield,
                  title: "Confiance",
                  desc: "40+ ans de réputation irréprochable",
                },
                {
                  icon: Award,
                  title: "Excellence",
                  desc: "Standards professionnels élevés",
                },
                {
                  icon: Users,
                  title: "Proximité",
                  desc: "Service humain et personnalisé",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-4 rounded-xl text-center"
                  style={{
                    background: "var(--warm-gray)",
                    border: "1px solid var(--gold-200)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3"
                    style={{ background: "var(--green-700)" }}
                  >
                    <Icon size={18} color="var(--gold-300)" />
                  </div>
                  <div
                    className="font-semibold text-sm mb-1"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}
                  >
                    {title}
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
