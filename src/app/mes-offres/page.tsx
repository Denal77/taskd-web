
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

const offres = [
  { id: 1, image: "/N%201.png" },
  { id: 2, image: "/N%202.png" },
  { id: 3, image: "/N%203.png" },
  { id: 4, image: "/N%204.png" },
  { id: 5, image: "/N%205.png" },
];

const tags = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Développement mobile",
];

export default function MesOffresPage() {
  const [recherche, setRecherche] = useState("");
  const [voirPlus, setVoirPlus] = useState(false);

  const resultats = offres.filter(() =>
    "conception de site web".includes(recherche.toLowerCase())
  );

  const affichees = voirPlus ? resultats : resultats.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <DashboardNavbar active="offres" />

      <main className="mx-auto w-full max-w-[1100px] px-5 pb-10 pt-9">
        {/* TITRE ET BOUTON */}
        <div className="mb-7 flex items-center justify-between gap-5">
          <h1 className="max-w-[530px] text-[31px] font-extrabold leading-[1.12] text-[#292929]">
            Ajoutez encore plus d’offres et
            <br />
            optimisez vos projets
          </h1>

          <Link
            href="/create-offer"
            className="flex h-[38px] w-[150px] shrink-0 items-center justify-center rounded-md bg-[#079bd3] text-[13px] font-medium text-white transition hover:bg-sky-600"
          >
            Poster une offre
          </Link>
        </div>

        {/* BARRE DE RECHERCHE */}
        <div className="mb-8 flex h-[38px] w-full max-w-[350px] items-center gap-3 rounded-md border border-[#dedede] bg-white px-3">
          <span className="text-base text-gray-500">⌕</span>

          <input
            type="text"
            value={recherche}
            onChange={(e) => {
              setRecherche(e.target.value);
              setVoirPlus(false);
            }}
            placeholder="Recherche votre offre"
            className="w-full bg-transparent text-[13px] text-gray-700 outline-none placeholder:text-gray-400"
          />
        </div>

        {/* CARTES DES OFFRES */}
        <div className="space-y-[9px]">
          {affichees.map((offre) => (
            <article
              key={offre.id}
              className="grid min-h-[120px] grid-cols-1 items-center rounded-xl bg-white px-4 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.025)] md:grid-cols-[minmax(0,1fr)_150px]"
            >
              {/* IMAGE ET DESCRIPTION */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-[65px] w-[65px] shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={offre.image}
                    alt="Illustration de l'offre"
                    fill
                    sizes="65px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="mb-1 text-[15px] font-bold text-[#171717]">
                    Conception de site web
                  </h2>

                  <p className="mb-2 max-w-[460px] text-[12px] leading-[1.5] text-[#777]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Ac augue ut adipiscing est magna turpis praesent volutpat
                    pellentesque. Amet, id eget aenean viverra a pulvinar sed
                    libero ut bibendum...
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#f1f1f1] px-2.5 py-1 text-[10px] text-[#555]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* PRIX, DEADLINE ET TÂCHES */}
              <div className="flex flex-col gap-3 md:pl-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="whitespace-nowrap text-[14px] font-bold text-[#222]">
                    ◈ XOF 30000 - 60000
                  </p>

                  <button
                    type="button"
                    aria-label="Options de l'offre"
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#333] text-[11px] text-[#333]"
                  >
                    ⋯
                  </button>
                </div>

                <div>
                  <p className="text-[11px] text-[#888]">
                    ◷ Deadline de tâche
                  </p>
                  <p className="pl-3 text-[12px] font-semibold text-[#222]">
                    15 Janvier 2023
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-green-600">
                    ✓ Tâches disponibles:
                  </p>
                  <p className="pl-3 text-[12px] font-semibold text-[#222]">
                    03
                  </p>
                </div>
              </div>
            </article>
          ))}

          {affichees.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500">
              Aucune offre trouvée.
            </p>
          )}
        </div>

        {/* VOIR PLUS */}
        <div className="mt-7 mb-8 flex justify-center">
          <Link
            href="/voir-plus"
            className="text-[14px] font-bold text-black underline"
          >
            Voir plus ...
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
