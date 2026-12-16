
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-14 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Colonne 1 : Logo + réseaux sociaux */}
          <div>
            {/* LOGO TASKD CLIQUABLE */}
            <Link href="/" className="mb-6 inline-flex items-center">
        <Image
    src="/logo-taskd-footer.png"
    alt="TaskD"
    width={180}
height={80}
className="h-[70px] w-[170px] object-contain"
  />
     </Link>

            <p className="text-gray-300 text-sm mb-4">
              Suivez nous sur:
            </p>

            <div className="flex gap-3">

              {/* Facebook */}
              <a href="#" aria-label="Facebook" className="hover:opacity-70 transition">
                <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="#" aria-label="LinkedIn" className="hover:opacity-70 transition">
                <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.4v6.3zM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1zM7.1 20.4H3.6V9h3.5v11.4z" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a href="#" aria-label="Twitter" className="hover:opacity-70 transition">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="white">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>

            </div>
          </div>

          {/* Colonne 2 : A propos */}
          <div>
            <h3 className="font-bold mb-6">A propos</h3>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition">Qui sommes nous</a></li>
              <li><a href="#" className="hover:text-white transition">Ce que nous proposons</a></li>
              <li><a href="#" className="hover:text-white transition">Fonctionnement</a></li>
              <li><a href="#" className="hover:text-white transition">Nouveauté</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Termes */}
          <div>
            <h3 className="font-bold mb-6">Termes</h3>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition">Confidentialité et sécurité</a></li>
              <li><a href="#" className="hover:text-white transition">Conditions d&apos;utilisations</a></li>
              <li><a href="#" className="hover:text-white transition">Informations supplémentaires</a></li>
              <li><a href="#" className="hover:text-white transition">Devis d&apos;échange</a></li>
            </ul>
          </div>

          {/* Colonne 4 : Partenaires */}
          <div>
            <h3 className="font-bold mb-6">Partenaires</h3>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white transition">MTN</a></li>
              <li><a href="#" className="hover:text-white transition">Google</a></li>
              <li><a href="#" className="hover:text-white transition">Alibaba</a></li>
              <li><a href="#" className="hover:text-white transition">Amazone</a></li>
            </ul>
          </div>

        </div>

        {/* Ligne de séparation */}
        <hr className="border-gray-600 my-10" />

        {/* Copyright */}
        <p className="text-center text-gray-300 text-sm">
          Student, Copyright 2022 - Tout droits réservés
        </p>

      </div>
    </footer>
  );
}
