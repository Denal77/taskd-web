
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

const candidats = [
  {
    id: 1,
    image: "/DASILVA Elene.png",
    nom: "DASILVA Elene",
    note: "65",
    couleur: "green",
  },
  {
    id: 2,
    image: "/DOMINGO Fulgence.png",
    nom: "DOMINGO Fulgence",
    note: "45",
    couleur: "yellow",
  },
  {
    id: 3,
    image: "/AZIFAN Rose.png",
    nom: "AZIFAN Rose",
    note: "15",
    couleur: "red",
  },
  {
    id: 4,
    image: "/TAKO Bernice.png",
    nom: "TAKO Bernice",
    note: "65",
    couleur: "green",
  },
  {
    id: 5,
    image: "/HESSANON Jim.png",
    nom: "HESSANON Jim",
    note: "65",
    couleur: "green",
  },
  {
    id: 6,
    image: "/DASILVA Elene2.png",
    nom: "DASILVA Elene",
    note: "65",
    couleur: "green",
  },
];

const categories = [
  "Back-End Developer",
  "Maintenance DevOps",
  "Front-End Developer",
];

const competences = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Développement mobile",
];

function IconeRecherche() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function IconePersonne() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

function IconeCalendrier() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function NoteCandidat({
  note,
  couleur,
}: {
  note: string;
  couleur: string;
}) {
  const styles: Record<string, string> = {
    green: "border-green-600 bg-green-50 text-green-700",
    yellow: "border-yellow-400 bg-yellow-50 text-yellow-700",
    red: "border-red-400 bg-red-50 text-red-700",
  };

  return (
    <div
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold ${styles[couleur]}`}
    >
      {note}
    </div>
  );
}

export default function VoirPlusPage() {
  const [recherche, setRecherche] = useState("");
  const [categorieActive, setCategorieActive] = useState(
    "Back-End Developer"
  );

  const candidatsFiltres = candidats.filter((candidat) =>
    candidat.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* NAVBAR EXISTANTE */}
      <DashboardNavbar active="offres" />

      <main className="mx-auto w-full max-w-[1100px] px-5 pb-16 pt-7">

        {/* RECHERCHE ET AJOUT DE TÂCHE */}
        <div className="mb-11 flex items-center justify-between gap-4 px-0 md:px-8">
          <div className="flex h-[40px] w-full max-w-[360px] items-center gap-2 rounded-md border border-[#e5e5e5] bg-white px-3">
            <span className="text-[#999]">
              <IconeRecherche />
            </span>

            <input
              type="text"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Recherche votre offre"
              className="w-full bg-transparent text-[13px] text-[#333] outline-none placeholder:text-[#999]"
            />
          </div>

          <Link
            href="/ajout-tache"
            className="flex h-[40px] w-[175px] shrink-0 items-center justify-center rounded-md bg-[#079bd3] text-[13px] font-medium text-white hover:bg-[#0788ba]"
          >
            Ajouter une tâche
          </Link>
        </div>

        {/* GRANDE CARTE : CONCEPTION DE SITE WEB */}
        <section className="mb-14 rounded-xl bg-white px-6 py-7 shadow-[0_2px_12px_rgba(0,0,0,0.025)] md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-start">

            <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-lg">
              <Image
                src="/Conception Web.png"
                alt="Conception de site web"
                fill
                sizes="76px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="mb-1 text-[19px] font-bold text-[#171717]">
                Conception de site web
              </h1>

              <p className="max-w-[560px] text-[13px] leading-[1.6] text-[#777]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Ac augue ut adipiscing est magna turpis praesent volutpat.
                Amet, id eget aenean viverra a pulvinar. Eu varius sed ut
                libero ut bibendum. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Ac augue ut adipiscing est magna turpis
                praesent volutpat.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {competences.map((competence) => (
                  <span
                    key={competence}
                    className="rounded-full bg-[#f1f1f1] px-3 py-1 text-[11px] text-[#555]"
                  >
                    {competence}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-x-9 gap-y-3">
                <div>
                  <p className="flex items-center gap-1 text-[12px] text-[#888]">
                    <IconeCalendrier />
                    Deadline de la tâche
                  </p>
                  <p className="pl-4 text-[13px] font-semibold text-[#222]">
                    15 Janvier 2023
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1 text-[12px] font-medium text-green-600">
                    <span>◉</span>
                    Tâches disponibles:
                  </p>
                  <p className="pl-4 text-[13px] font-semibold text-[#222]">
                    03
                  </p>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 md:min-w-[195px]">
              <p className="whitespace-nowrap text-[17px] font-bold text-[#222]">
                ♧ EUR 30000 - 60000
              </p>

              <button
                type="button"
                aria-label="Options de l'offre"
                className="flex h-6 w-6 items-center justify-center rounded-md border border-[#777] text-[13px] text-[#333]"
              >
                ⋮
              </button>
            </div>
          </div>
        </section>

        {/* CATÉGORIES */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {categories.map((categorie, index) => (
            <button
              key={categorie}
              type="button"
              onClick={() => setCategorieActive(categorie)}
              className={`flex items-center gap-1.5 border-b pb-2 text-[13px] transition ${
                categorieActive === categorie
                  ? "border-[#079bd3] font-semibold text-[#079bd3]"
                  : "border-transparent text-[#c5c5c5] hover:text-[#079bd3]"
              }`}
            >
              <span className="text-[13px]">
                {index === 0 ? "◉" : index === 1 ? "◷" : "♧"}
              </span>
              {categorie}
            </button>
          ))}
        </div>

        {/* CARTE BACK-END DEVELOPER */}
        <section className="mb-7 rounded-xl border border-[#8cc9df] bg-[#f9fdff] px-5 py-5 md:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start">

            <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-lg">
              <Image
                src="/Back-end.png"
                alt="Back-End Developer"
                fill
                sizes="76px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="mb-1 text-[16px] font-bold text-[#171717]">
                {categorieActive}
              </h2>

              <p className="mb-3 max-w-[490px] text-[13px] leading-[1.55] text-[#777]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Ac augue ut adipiscing est magna turpis praesent volutpat.
                Volutpat, amet, id eget aenean viverra a pulvinar. Eu varius
                sed ut libero ut bibendum.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {competences.map((competence) => (
                  <span
                    key={competence}
                    className="rounded-full border border-[#8cc9df] bg-white px-2.5 py-1 text-[11px] text-[#555]"
                  >
                    {competence}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-5 md:min-w-[190px]">
              <div className="flex items-center justify-between gap-2">
                <p className="whitespace-nowrap text-[15px] font-bold text-[#222]">
                  ◈ XOF 30000 - 60000
                </p>

                <button
                  type="button"
                  aria-label="Options de la tâche"
                  className="flex h-5 w-5 items-center justify-center rounded-md border border-[#777] text-[13px]"
                >
                  ⋮
                </button>
              </div>

              <div>
                <p className="flex items-center gap-1 text-[12px] text-[#999]">
                  <IconeCalendrier />
                  Deadline de tâche
                </p>
                <p className="pl-4 text-[13px] font-semibold text-[#222]">
                  15 Janvier 2023
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LES SIX PROFILS EN DEUX COLONNES */}
        <section>
          <div className="grid grid-cols-1 gap-6 px-0 md:grid-cols-2 md:gap-x-6 md:gap-y-6 md:px-2">
            {candidatsFiltres.map((candidat) => (
              <article
                key={candidat.id}
                className="min-w-0 rounded-xl bg-white px-5 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.025)]"
              >
                {/* PHOTO ET IDENTITÉ */}
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-[85px] w-[250px] shrink-0 overflow-hidden rounded-lg bg-white">
                      {candidat.image && (
                        <Image
                          src={candidat.image}
                          alt={candidat.nom}
                          fill
                          sizes="250px"
                          className="object-contain"
                        />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[15px] font-bold text-[#171717]">
                        {candidat.nom}
                      </h3>

                      <p className="mt-2 flex items-center gap-1 text-[13px] text-[#555]">
                        <IconePersonne />
                        Expert en cybersécurité
                      </p>

                      <p className="mt-2 flex items-center text-[13px] text-[#777]">
                        <span className="text-[15px] text-[#efbd25]">★</span>
                        <span className="ml-1 font-semibold text-[#444]">
                          4.0
                        </span>
                        <span className="ml-2 text-[#999]">
                          (54 avis)
                        </span>
                      </p>
                    </div>
                  </div>

                    <NoteCandidat
                      note={candidat.note}
                      couleur={candidat.couleur}
                    />
                  </div>


                {/* DESCRIPTION */}
                <p className="mb-4 min-h-[65px] text-[13px] leading-[1.6] text-[#888]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Ac augue ut adipiscing est magna turpis praesent volutpat.
                  Amet, id eget aenean viverra a pulvinar. Eu varius sed ut
                  libero ut bibendum.
                </p>

                {/* VOIR PLUS */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    className="h-[39px] w-full max-w-[280px] rounded-md border border-[#8cc9df] bg-white text-[13px] font-medium text-[#079bd3] transition hover:bg-[#f0faff]"
                  >
                    Voir plus
                  </button>
                </div>
              </article>
            ))}
          </div>

          {candidatsFiltres.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500">
              Aucun candidat trouvé.
            </p>
          )}
        </section>
      </main>

      {/* FOOTER COMMUN : INCHANGÉ */}
      <Footer />
    </div>
  );
}
