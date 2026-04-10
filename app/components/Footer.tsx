"use client";
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#0f2419", borderTop: "1px solid rgba(201,151,58,0.2)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/images/sci-sanogo-logo-transparent (1).png"
                alt="S.C.I. SANOGO"
                style={{ height: "72px", width: "auto" }}
              />
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
              Votre partenaire de confiance pour la gestion, la location et la rénovation immobilière
              à Abidjan depuis plus de 40 ans.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: "#1877F2" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="white"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: "#000", border: "1px solid rgba(255,255,255,0.15)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://wa.me/2250700889899" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: "#25D366" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--gold-400)" }}>
              Navigation
            </div>
            <div className="space-y-3">
              {[
                ["À propos", "#about"],
                ["Services", "#services"],
                ["Nos biens", "#properties"],
                ["Galerie", "#gallery"],
                ["Témoignages", "#testimonials"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a key={label} href={href}
                  className="block text-sm transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--gold-300)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Hours + Contact */}
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "var(--gold-400)" }}>
              Horaires d&apos;ouverture
            </div>
            <div className="space-y-2 text-sm mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>
              <div className="flex justify-between gap-4">
                <span>Lundi – Vendredi</span>
                <span style={{ color: "rgba(255,255,255,0.7)" }}>8h – 18h</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Samedi</span>
                <span style={{ color: "rgba(255,255,255,0.7)" }}>9h – 13h</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Dimanche</span>
                <span style={{ color: "rgba(255,255,255,0.3)" }}>Fermé</span>
              </div>
            </div>
            <div className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold-400)" }}>
              Contact direct
            </div>
            <div className="space-y-1">
              <a href="tel:+2250700889899" className="block text-sm transition-colors duration-200" style={{ color: "rgba(255,255,255,0.55)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--gold-300)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}>
                +225 07 00 88 98 99
              </a>
              <a href="mailto:info@scisanogo.com" className="block text-sm transition-colors duration-200" style={{ color: "rgba(255,255,255,0.55)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--gold-300)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}>
                info@scisanogo.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 text-xs"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.25)" }}
        >
          <span>© {year} S.C.I. SANOGO. Tous droits réservés.</span>
          <span>02 BP 483 Abidjan 02, Côte d&apos;Ivoire</span>
        </div>
      </div>
    </footer>
  );
}