"use client";
import { useEffect, useRef } from "react";
import { Camera } from "lucide-react";

// Add your real photos to /public/images/ and update these paths
const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Salon appartement Abidjan", span: "col-span-2 row-span-2" },
  { src: "/images/gallery-2.jpg", alt: "Cuisine moderne", span: "" },
  { src: "/images/gallery-3.jpg", alt: "Chambre principale", span: "" },
  { src: "/images/gallery-4.jpg", alt: "Salle de bain", span: "" },
  { src: "/images/gallery-5.jpg", alt: "Vue extérieure immeuble", span: "" },
  { src: "/images/gallery-6.jpg", alt: "Terrasse avec vue", span: "col-span-2" },
];

export default function Gallery() {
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
      id="gallery"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--green-950)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="reveal text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--gold-400)" }}
          >
            Photos réelles
          </div>
          <h2
            className="reveal text-5xl md:text-6xl font-semibold text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Galerie
          </h2>
          <p
            className="reveal mt-4 text-sm max-w-md mx-auto"
            style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.8 }}
          >
            Découvrez nos appartements et espaces rénovés à travers Abidjan.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-48 gap-3" style={{ gridAutoRows: "200px" }}>
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative rounded-xl overflow-hidden ${img.span}`}
              style={{ background: "var(--green-800)" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              {/* Fallback placeholder */}
              <div
                className="absolute inset-0 -z-10 flex flex-col items-center justify-center gap-2"
                style={{ background: "var(--green-800)" }}
              >
                <Camera size={24} style={{ color: "var(--gold-500)", opacity: 0.5 }} />
                <span className="text-xs text-center px-4" style={{ color: "rgba(255,255,255,0.3)" }}>
                  {img.alt}
                </span>
              </div>
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                style={{
                  background: "linear-gradient(to top, rgba(10,31,15,0.8) 0%, transparent 60%)",
                }}
              >
                <span className="text-white text-sm font-medium">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Note for developer */}
        <p
          className="reveal text-center mt-8 text-xs"
          style={{ color: "rgba(255,255,255,0.2)" }}
        >
          Ajoutez vos photos dans /public/images/gallery-1.jpg à gallery-6.jpg
        </p>
      </div>
    </section>
  );
}
