"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "À propos", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Biens", href: "#properties" },
  { label: "Galerie", href: "#gallery" },
  { label: "Témoignages", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(255,255,255,0.97)"
            : "linear-gradient(to bottom, rgba(10,31,15,0.65), transparent)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "none",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img
              src="/images/sci-sanogo-logo-transparent (1).png"
              alt="S.C.I. SANOGO"
              style={{ height: "64px", width: "auto" }}
            />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: scrolled ? "var(--text-dark)" : "rgba(255,255,255,0.9)" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--gold-500)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = scrolled ? "var(--text-dark)" : "rgba(255,255,255,0.9)")
                }
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
              style={{ background: "var(--gold-500)" }}
            >
              Nous contacter
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden"
            style={{ color: scrolled ? "var(--text-dark)" : "white" }}
            onClick={() => setOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10"
          style={{ background: "white" }}
        >
          <button
            className="absolute top-5 right-6"
            style={{ color: "var(--text-dark)" }}
            onClick={close}
          >
            <X size={28} />
          </button>
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={close}
              className="text-3xl font-light"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-dark)" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={close}
            className="mt-4 px-8 py-3 rounded-lg text-white font-semibold text-lg"
            style={{ background: "var(--gold-500)" }}
          >
            Nous contacter
          </a>
        </div>
      )}
    </>
  );
}