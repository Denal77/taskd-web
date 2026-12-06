"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

const categories = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Développement mobile",
  "Intelligence artificielle",
  "Datascience",
];

const offres = [
  { id: 1, titre: "Conception de site web", categorie: "Web Design" },
  { id: 2, titre: "Conception de site web", categorie: "Web Design" },
  { id: 3, titre: "Conception de site web", categorie: "Web Design" },
  { id: 4, titre: "Conception de site web", categorie: "Web Design" },
];

export default function MesOffresDeuxPage() {
  const [recherche, setRecherche] = useState("");
  const [categorieActive, setCategorieActive] = useState("Web Design");
  const [message, setMessage] = useState("");

  const offresFiltrees = useMemo(() => {
    return offres.filter((offre) => {
      const correspondRecherche = offre.titre
        .toLowerCase()
        .includes(recherche.toLowerCase());

      const correspondCategorie =
        !categorieActive || offre.categorie === categorieActive;

      return correspondRecherche && correspondCategorie;
    });
  }, [recherche, categorieActive]);

  return (
    <>
      <DashboardNavbar active="offres" />

      <main className="min-h-screen bg-[#fafafa]">
        <div className="mx-auto max-w-[1100px] px-5 pb-12 pt-12 md:px-8 md:pt-16">

          {/* TITRE */}
          <h1 className="max-w-[650px] text-[27px] font-extrabold leading-[1.15] text-[#202020] md:text-[34px]">
            Faites vous remarquer dès le
            <br className="hidden sm:block" /> premier instant et prenez le devant
          </h1>

          {/* RECHERCHE */}
          <div className="relative mt-10 max-w-[390px]">
            <svg
              className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Recherche votre offre"
              className="h-[43px] w-full rounded-[6px] border border-[#dedede] bg-white pl-11 pr-4 text-[13px] outline-none focus:border-[#079bd3]"
            />
          </div>

          {/* CATÉGORIES */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {categories.map((categorie) => (
              <button
                key={categorie}
                type="button"
                onClick={() =>
                  setCategorieActive(
                    categorieActive === categorie ? "" : categorie
                  )
                }
                className={`rounded-full px-3 py-1.5 text-[11px] transition ${
                  categorieActive === categorie
                    ? "bg-[#e9e9e9] font-bold text-[#222]"
                    : "bg-transparent text-[#444] hover:bg-[#eeeeee]"
                }`}
              >
                {categorie}
              </button>
            ))}
          </div>

          {/* LISTE DES OFFRES */}
          <div className="relative mt-7">
            <div className="space-y-5">
              {offresFiltrees.map((offre, index) => (
                <article
                  key={offre.id}
                  className="grid gap-5 rounded-[12px] bg-white px-5 py-6 shadow-[0_3px_18px_rgba(0,0,0,0.025)] md:grid-cols-[1fr_240px] md:px-7"
                >
                  {/* PARTIE GAUCHE */}
                  <div className="flex min-w-0 flex-col gap-4 sm:flex-row">
                    <div className="relative h-[86px] w-[86px] shrink-0 overflow-hidden rounded-[9px]">
                      <Image
                        src="/Conception Web.png"
                        alt="Conception Web"
                        fill
                        sizes="86px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="text-[16px] font-bold text-[#171717]">
                        {offre.titre}
                      </h2>

                      <p className="mt-2 max-w-[540px] text-[13px] leading-[1.55] text-[#777]">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Ac augue ut adipiscing est magna turpis praesent
                        volutpat. Amet, id eget aenean viverra a pulvinar.
                        Eu varius sed ut libero ut bibendum.
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {[
                          "Web Design",
                          "Java",
                          "Marketing",
                          "DevOps",
                          "Développement mobile",
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[#f1f1f1] px-3 py-1 text-[10px] text-[#444]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                          href="/voir-plus-2"
                          className="flex h-[39px] min-w-[135px] items-center justify-center rounded-[5px] border border-[#079bd3] px-5 text-[12px] font-medium text-[#079bd3] transition hover:bg-[#effaff]"
                        >
                          Voir plus
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            setMessage("Votre candidature a été prise en compte.")
                          }
                          className="flex h-[39px] min-w-[135px] items-center justify-center rounded-[5px] bg-[#079bd3] px-5 text-[12px] font-semibold text-white transition hover:bg-[#067eae]"
                        >
                          Postuler
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* PARTIE DROITE */}
                  <div className="flex flex-col gap-5 pt-1 md:pl-3">
                    <div className="flex items-center gap-2 text-[14px] font-bold text-[#202020]">
                      <span className="text-[15px]">♧</span>
                      XOF 30000 - 60000
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-[12px] text-[#777]">
                        <span>◷</span>
                        Deadline de tâche
                      </p>
                      <p className="ml-5 mt-1 text-[12px] font-semibold text-[#252525]">
                        15 Janvier 2023
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-[12px] text-[#777]">
                        <span>♙</span>
                        Délégueur de tâche
                      </p>
                      <p className="ml-5 mt-1 text-[12px] font-semibold text-[#252525]">
                        15 Janvier 2023
                      </p>
                    </div>
                  </div>
                </article>
              ))}

              {offresFiltrees.length === 0 && (
                <p className="rounded-lg bg-white px-6 py-10 text-center text-[14px] text-gray-500">
                  Aucune offre trouvée.
                </p>
              )}
            </div>

            {/* ESTOMPÉ EN BAS */}
            {offresFiltrees.length > 3 && (
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[115px] bg-gradient-to-b from-transparent to-[#fafafa]" />
            )}
          </div>

          {/* VOIR PLUS */}
          <div className="relative z-10 mt-1 flex justify-center">
            <Link
              href="/voir-plus-2"
              className="text-[14px] font-bold text-black underline underline-offset-4 hover:text-[#079bd3]"
            >
              Voir plus ...
            </Link>
          </div>

          {message && (
            <p className="mt-5 text-center text-[13px] text-[#079bd3]">
              {message}
            </p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
