"use client";
import { useEffect, useRef } from "react";
import { MapPin, BedDouble, Bath, Maximize, ChevronRight } from "lucide-react";

const properties = [
  {
    id: 1,
    image: "/images/property-1.jpg",
    title: "Appartement Moderne Cocody",
    price: "350 000 FCFA / mois",
    location: "Cocody Riviera, Abidjan",
    beds: 3,
    baths: 2,
    area: 95,
    description:
      "Bel appartement lumineux avec terrasse, cuisine équipée et parking sécurisé dans une résidence gardée.",
    badge: "Disponible",
    badgeColor: "var(--green-500)",
  },
  {
    id: 2,
    image: "/images/property-2.jpg",
    title: "Studio Meublé Plateau",
    price: "180 000 FCFA / mois",
    location: "Plateau, Abidjan",
    beds: 1,
    baths: 1,
    area: 38,
    description:
      "Studio entièrement meublé et équipé, idéal pour professionnels. Proximité transport et commerces.",
    badge: "Meublé",
    badgeColor: "var(--gold-600)",
  },
  {
    id: 3,
    image: "/images/property-3.jpg",
    title: "Villa 4 Chambres Marcory",
    price: "680 000 FCFA / mois",
    location: "Marcory Zone 4, Abidjan",
    beds: 4,
    baths: 3,
    area: 180,
    description:
      "Magnifique villa avec jardin privé, piscine, gardien 24h/24 dans un quartier résidentiel prisé.",
    badge: "Premium",
    badgeColor: "var(--gold-500)",
  },
  {
    id: 4,
    image: "/images/property-4.jpg",
    title: "Appartement 2P Yopougon",
    price: "150 000 FCFA / mois",
    location: "Yopougon Selmer, Abidjan",
    beds: 2,
    baths: 1,
    area: 55,
    description:
      "Appartement confortable dans une résidence calme, bien entretenu avec espaces verts.",
    badge: "Disponible",
    badgeColor: "var(--green-500)",
  },
  {
    id: 5,
    image: "/images/property-5.jpg",
    title: "Duplex Luxe Deux-Plateaux",
    price: "950 000 FCFA / mois",
    location: "Deux-Plateaux Vallons, Abidjan",
    beds: 5,
    baths: 4,
    area: 250,
    description:
      "Duplex de standing avec finitions haut de gamme, domotique, salle de sport et vue panoramique.",
    badge: "Exclusif",
    badgeColor: "var(--green-600)",
  },
  {
    id: 6,
    image: "/images/property-6.jpg",
    title: "Appartement Treichville",
    price: "120 000 FCFA / mois",
    location: "Treichville, Abidjan",
    beds: 2,
    baths: 1,
    area: 48,
    description:
      "Appartement propre et fonctionnel, idéalement situé près du port et des axes principaux.",
    badge: "Disponible",
    badgeColor: "var(--green-500)",
  },
];

export default function Properties() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 80);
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
      id="properties"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--warm-gray)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div
              className="reveal text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--gold-500)" }}
            >
              Notre portefeuille
            </div>
            <h2
              className="reveal text-5xl md:text-6xl font-semibold leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Nos Biens Disponibles
            </h2>
          </div>
          <a
            href="#contact"
            className="reveal inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 whitespace-nowrap"
            style={{
              background: "var(--green-700)",
              color: "white",
            }}
          >
            Voir tous les biens <ChevronRight size={16} />
          </a>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p, i) => (
            <div
              key={p.id}
              className={`reveal reveal-delay-${(i % 4) + 1} group rounded-2xl overflow-hidden bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
              style={{
                boxShadow: "0 4px 24px rgba(10,31,15,0.08)",
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                {/* Fallback */}
                <div
                  className="absolute inset-0 -z-10 flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--green-700), var(--green-900))",
                  }}
                >
                  <span
                    className="text-6xl opacity-20"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: "white" }}
                  >
                    {p.id}
                  </span>
                </div>
                {/* Badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ background: p.badgeColor }}
                >
                  {p.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div
                  className="flex items-center gap-1 text-xs mb-2"
                  style={{ color: "var(--text-muted)" }}
                >
                  <MapPin size={11} />
                  {p.location}
                </div>
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {p.title}
                </h3>
                <p
                  className="text-xs leading-relaxed mb-4"
                  style={{ color: "var(--text-muted)", lineHeight: 1.7 }}
                >
                  {p.description}
                </p>

                {/* Meta */}
                <div
                  className="flex items-center gap-4 py-3 mb-4 text-xs"
                  style={{
                    borderTop: "1px solid var(--warm-gray)",
                    color: "var(--text-muted)",
                  }}
                >
                  <span className="flex items-center gap-1">
                    <BedDouble size={12} /> {p.beds} ch.
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath size={12} /> {p.baths} sdb.
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize size={12} /> {p.area} m²
                  </span>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div
                      className="text-xl font-bold"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        color: "var(--green-600)",
                      }}
                    >
                      {p.price}
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-white transition-all duration-200 hover:opacity-90"
                    style={{ background: "var(--green-600)" }}
                  >
                    Renseignements
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
