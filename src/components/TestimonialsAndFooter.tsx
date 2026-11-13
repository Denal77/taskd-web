"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marc Tayson",
    role: "Ingénieur en informatique",
    quote:
      "Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez",
    image: "/marc.jpg", // Fichier dans public/marc.jpg
  },
  {
    id: 2,
    name: "Ella TOKO",
    role: "Gestionnaire d'entreprises",
    quote:
      "Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulezRecevez des tâches rapides",
    image: "/ella.jpg", // Fichier dans public/ella.jpg
  },
  {
    id: 3,
    name: "Jean Dupont",
    role: "Développeur Fullstack",
    quote:
      "Une plateforme fluide et rapide pour rentabiliser son temps libre en toute sécurité.",
    image: "/marc.jpg",
  },
];

export default function TestimonialsAndFooter() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 580; // Largeur carte (540px) + gap (40px)
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full bg-white text-[#1e1e1e] overflow-x-hidden">
      {/* SECTION TÉMOIGNAGES */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* En-tête + Flèches */}
          <div className="flex items-center justify-between mb-10">
            <h2
              className="text-2xl md:text-[32px] font-extrabold text-[#222222]"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Nos utilisateurs disent
            </h2>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => handleScroll("left")}
                aria-label="Précédent"
                className="w-7 h-7 rounded-md border-[1.5px] border-[#222222] flex items-center justify-center text-[#222222] hover:bg-[#222222] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              </button>
              <button
                onClick={() => handleScroll("right")}
                aria-label="Suivant"
                className="w-7 h-7 rounded-md border-[1.5px] border-[#222222] flex items-center justify-center text-[#222222] hover:bg-[#222222] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Liste des cartes avec défilement horizontal */}
          <div
            ref={scrollRef}
            className="flex gap-10 overflow-x-auto scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="flex-none w-full sm:w-[540px] bg-[#f5f5f5] rounded-[24px] p-5 md:p-6 flex flex-col sm:flex-row items-center gap-6 md:gap-7"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] rounded-[20px] object-cover shrink-0"
                />
                <div className="text-center sm:text-left">
                  <h3
                    className="text-xl md:text-[22px] font-extrabold text-[#222222] mb-1"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#4a4a4a] mb-4">{item.role}</p>
                  <p className="text-[13.5px] leading-relaxed text-[#777777]">
                    {item.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#021024] text-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10">
          {/* Colonne 1 : Logo & Réseaux */}
          <div>
            <a
              href="#"
              className="inline-block text-3xl text-white mb-9"
              style={{ fontFamily: "var(--font-pacifico), cursive" }}
            >
              TaskD
            </a>
            <p className="text-xs text-gray-300 mb-3.5">Suivez nous sur:</p>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white text-[#021024] flex items-center justify-center hover:-translate-y-1 transition-transform"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 320 512">
                  <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white text-[#021024] flex items-center justify-center hover:-translate-y-1 transition-transform"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512">
                  <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
                </svg>
              </a>
              {/* Twitter */}
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-white text-[#021024] flex items-center justify-center hover:-translate-y-1 transition-transform"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 512 512">
                  <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Colonne 2 : A propos */}
          <div>
            <h4 className="text-base font-bold mb-6">A propos</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">Qui sommes nous</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ce que nous proposons</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fonctionnement</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nouveauté</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Termes */}
          <div>
            <h4 className="text-base font-bold mb-6">Termes</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">Confidentialité et sécurité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Conditions d&apos;utilisations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Informations supplémentaires</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Devis d&apos;echange</a></li>
            </ul>
          </div>

          {/* Colonne 4 : Partenaires */}
          <div>
            <h4 className="text-base font-bold mb-6">Partenaires</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">MTN</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Google</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Alibaba</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Amazone</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}