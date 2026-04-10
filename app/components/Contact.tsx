"use client";
import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });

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

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    // Replace with your form handler / API route
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="py-28 px-6" style={{ background: "var(--cream)" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--gold-500)" }}>
            Prenons contact
          </div>
          <h2 className="reveal text-5xl md:text-6xl font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Contactez-nous
          </h2>
          <p className="reveal mt-4 text-base max-w-md mx-auto" style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
            Notre équipe est disponible pour répondre à toutes vos questions immobilières.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info column */}
          <div className="lg:col-span-2 space-y-5">
            {/* Contact cards */}
            {[
              { icon: MapPin, label: "Adresse", value: "02 BP 483 Abidjan 02\nCôte d'Ivoire" },
              { icon: Phone, label: "Téléphone", value: "+225 07 00 88 98 99" },
              { icon: Mail, label: "Email", value: "info@scisanogo.com" },
              { icon: Clock, label: "Horaires", value: "Lun – Ven : 8h00 – 18h00\nSam : 9h00 – 13h00" },
            ].map(({ icon: Icon, label, value }, i) => (
              <div
                key={label}
                className={`reveal reveal-delay-${i + 1} flex gap-4 p-5 rounded-2xl bg-white`}
                style={{ border: "1px solid var(--gold-100)", boxShadow: "0 2px 12px rgba(10,31,15,0.06)" }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--green-700)" }}>
                  <Icon size={18} color="var(--gold-300)" />
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-wider uppercase mb-1" style={{ color: "var(--text-muted)" }}>{label}</div>
                  <div className="text-sm font-medium whitespace-pre-line" style={{ lineHeight: 1.7 }}>{value}</div>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="reveal p-5 rounded-2xl bg-white" style={{ border: "1px solid var(--gold-100)" }}>
              <div className="text-xs font-semibold tracking-wider uppercase mb-4" style={{ color: "var(--text-muted)" }}>Réseaux sociaux</div>
              <div className="flex gap-3">
                {/* Facebook */}
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "#1877F2" }} title="Facebook"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }} title="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="white"/>
                  </svg>
                </a>
                {/* Twitter / X */}
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "#000" }} title="Twitter / X"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.261 5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                {/* WhatsApp */}
                <a href="https://wa.me/2250700889899" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "#25D366" }} title="WhatsApp"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Map embed */}
            <div className="reveal rounded-2xl overflow-hidden" style={{ height: "200px", border: "1px solid var(--gold-100)" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127374.29456876702!2d-4.082625!3d5.359952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ea5311959121%3A0x3fe70ddce19221a6!2sAbidjan%2C%20C%C3%B4te%20d'Ivoire!5e0!3m2!1sfr!2s!4v1700000000000"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte Abidjan"
              />
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-3">
            <div className="reveal rounded-2xl p-8 bg-white" style={{ border: "1px solid var(--gold-100)", boxShadow: "0 8px 40px rgba(10,31,15,0.08)" }}>
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <CheckCircle size={56} style={{ color: "var(--green-500)" }} />
                  <h3 className="text-2xl font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Message envoyé !
                  </h3>
                  <p style={{ color: "var(--text-muted)" }}>
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                  <button onClick={() => setSent(false)} className="mt-4 px-6 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "var(--green-600)" }}>
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-semibold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Envoyez-nous un message
                  </h3>
                  <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
                    Remplissez le formulaire ci-dessous et nous vous contacterons rapidement.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                          Nom complet *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder="Votre nom"
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{ background: "var(--warm-gray)", border: "1.5px solid transparent" }}
                          onFocus={e => (e.target.style.border = "1.5px solid var(--green-400)")}
                          onBlur={e => (e.target.style.border = "1.5px solid transparent")}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                          placeholder="+225 07 00 00 00 00"
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{ background: "var(--warm-gray)", border: "1.5px solid transparent" }}
                          onFocus={e => (e.target.style.border = "1.5px solid var(--green-400)")}
                          onBlur={e => (e.target.style.border = "1.5px solid transparent")}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                        style={{ background: "var(--warm-gray)", border: "1.5px solid transparent" }}
                        onFocus={e => (e.target.style.border = "1.5px solid var(--green-400)")}
                        onBlur={e => (e.target.style.border = "1.5px solid transparent")}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                        Objet *
                      </label>
                      <select
                        required
                        value={form.subject}
                        onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                        style={{ background: "var(--warm-gray)", border: "1.5px solid transparent" }}
                        onFocus={e => (e.target.style.border = "1.5px solid var(--green-400)")}
                        onBlur={e => (e.target.style.border = "1.5px solid transparent")}
                      >
                        <option value="">Sélectionnez un objet</option>
                        <option>Location d&apos;appartement</option>
                        <option>Gestion immobilière</option>
                        <option>Rénovation</option>
                        <option>Renseignements généraux</option>
                        <option>Autre</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="Décrivez votre besoin..."
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                        style={{ background: "var(--warm-gray)", border: "1.5px solid transparent" }}
                        onFocus={e => (e.target.style.border = "1.5px solid var(--green-400)")}
                        onBlur={e => (e.target.style.border = "1.5px solid transparent")}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                      style={{ background: "var(--green-700)", boxShadow: "0 4px 20px rgba(26,61,35,0.3)" }}
                    >
                      <Send size={16} />
                      Envoyer le message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
