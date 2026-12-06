"use client";

import Image from "next/image";
import Link from "next/link";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

const avis = [
  {
    nom: "GADO Renée",
    role: "Expert en cybersécurité",
    photo: "/GADO Renée.png",
    note: 4,
  },
  {
    nom: "ADAMA Traoré",
    role: "DG de la banque TANC",
    photo: "/ADAMA Traoré.png",
    note: 3,
  },
  {
    nom: "AISSATOU Tama",
    role: "Assistante clientèle",
    photo: "/AISSATOU Tama.png",
    note: 4,
  },
  {
    nom: "ADAMA Traoré",
    role: "DG de la banque TANC",
    photo: "/ADAMA Traoré2.png",
    note: 3,
  },
];

const piecesJointes = [
  "Fichier_de_l'avenir.jpg",
  "affiche_moi.jpg",
  "project_brief.jpg",
];

function Etoiles({ note }: { note: number }) {
  return (
    <span className="flex items-center gap-[2px]" aria-label={`${note} sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={i < note ? "text-[#F5B900]" : "text-[#D9D9D9]"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export default function VoirPlusDeuxPage() {
  return (
    <>
      <DashboardNavbar active="offres" />

      <main className="min-h-screen bg-[#fafafa] px-6 pb-20 pt-10 md:px-10">
        <div className="mx-auto max-w-[1320px]">

          {/* RETOUR */}
          <Link
            href="/mes-offres-2"
            className="mb-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#222] hover:text-[#079bd3]"
          >
            <span className="text-lg">←</span>
            Retour
          </Link>

          {/* CARTE PRINCIPALE */}
          <section className="rounded-[12px] bg-white px-7 py-8 shadow-[0_3px_18px_rgba(0,0,0,0.025)] md:px-9 md:py-9">
            <div className="flex flex-col gap-6 md:flex-row">

              {/* IMAGE ET DESCRIPTION */}
              <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row">
                <div className="relative h-[112px] w-[112px] shrink-0 overflow-hidden rounded-[9px]">
                  <Image
                    src="/Conception Web.png"
                    alt="Conception Web"
                    fill
                    sizes="86px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h1 className="text-[23px] font-bold text-[#171717]">
                    Conception de site web
                  </h1>

                  <p className="mt-2 text-[15px] leading-[1.7] text-[#777]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Ac augue ut adipiscing est magna turpis praesent volutpat.
                    Amet, id eget aenean viverra a pulvinar. Eu varius sed ut
                    libero ut bibendum. Lorem ipsum dolor sit amet,
                    consectetur adipiscing elit.
                  </p>

                  <h2 className="mt-7 text-[16px] font-bold text-[#222]">
                    Compétences voulues
                  </h2>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      "Web Design",
                      "Java",
                      "Marketing",
                      "DevOps",
                      "Développement mobile",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#f1f1f1] px-4 py-2 text-[12px] text-[#444]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* INFORMATIONS DE L'OFFRE */}
              <div className="grid shrink-0 grid-cols-1 gap-5 border-t border-[#eeeeee] pt-4 sm:grid-cols-3 md:w-[480px] md:border-0 md:pt-0">
                <div>
                  <p className="flex items-center gap-2 text-[14px] text-[#777]">
                    <span className="text-[#079bd3]">♙</span>
                    Délégueur de tâche
                  </p>
                  <p className="ml-6 mt-2 text-[14px] font-bold text-[#222]">
                    JAGOU Karis
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-[14px] text-[#777]">
                    <span className="text-[#079bd3]">▣</span>
                    Budget
                  </p>
                  <p className="ml-6 mt-2 whitespace-nowrap text-[14px] font-bold text-[#222]">
                    XOF 30000 - 60000
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-[14px] text-[#777]">
                    <span className="text-[#079bd3]">◷</span>
                    Deadline de tâche
                  </p>
                  <p className="ml-6 mt-2 whitespace-nowrap text-[14px] font-bold text-[#222]">
                    15 Janvier 2023
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-center md:justify-start md:pl-[104px]">
              <Link
                href="/quiz-test"
                className="flex h-[46px] min-w-[160px] items-center justify-center rounded-[5px] bg-[#079bd3] px-6 text-[14px] font-semibold text-white transition hover:bg-[#067eae]"
              >
                Postuler
              </Link>
            </div>
          </section>

          {/* AVIS ET PIÈCES JOINTES */}
          <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-[1.15fr_0.85fr]">

            {/* NOTES ET AVIS */}
            <section className="rounded-[12px] bg-white px-7 py-7 shadow-[0_3px_18px_rgba(0,0,0,0.025)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eeeeee] pb-4">
                <h2 className="text-[21px] font-bold text-[#142033]">
                  Notes et avis de collaboration
                </h2>

                <div className="flex items-center gap-2 text-[14px]">
                  <span className="text-[#555]">54 avis</span>
                  <span className="text-[#F5B900]">★</span>
                  <strong className="text-[#222]">4.0</strong>
                </div>
              </div>

              <div className="max-h-[560px] space-y-7 overflow-y-auto pr-2 pt-4">
                {avis.map((personne, index) => (
                  <article
                    key={`${personne.nom}-${index}`}
                    className="flex gap-3"
                  >
                    <div className="relative h-[54px] w-[54px] shrink-0 overflow-hidden rounded-full">
                      <Image
                        src={personne.photo}
                        alt={personne.nom}
                        fill
                        sizes="38px"
                        className="rounded-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="text-[14px] font-bold text-[#222]">
                          {personne.nom}
                        </h3>
                        <span className="text-[12px] text-[#999]">|</span>
                        <p className="text-[13px] text-[#555]">
                          {personne.role}
                        </p>
                      </div>

                      <div className="mt-1 flex items-center gap-2">
                        <Etoiles note={personne.note} />
                        <span className="text-[11px] text-[#aaa]">
                          Aujourd'hui, 09:27
                        </span>
                      </div>

                      <p className="mt-2 text-[13px] leading-[1.65] text-[#777]">
                        Lorem ipsum dolor sit amet, consectetur adipiscing
                        elit. Ac augue ut adipiscing est magna turpis praesent
                        volutpat. Amet, id eget aenean viverra a pulvinar.
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* PIÈCES JOINTES */}
            <section className="rounded-[12px] bg-white px-7 py-7 shadow-[0_3px_18px_rgba(0,0,0,0.025)]">
              <div className="flex items-center justify-between border-b border-[#eeeeee] pb-4">
                <h2 className="text-[21px] font-bold text-[#142033]">
                  Pièces jointes
                </h2>

                <label
                  htmlFor="ajouter-piece-jointe"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center"
                  title="Ajouter un fichier"
                >
                  <Image
                    src="/Add.png"
                    alt="Ajouter un fichier"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </label>
                <input
                  id="ajouter-piece-jointe"
                  type="file"
                  className="hidden"
                />
              </div>

              <div className="space-y-4 pt-5">
                {piecesJointes.map((fichier) => (
                  <a
                    key={fichier}
                    href={`/pieces-jointes/${encodeURIComponent(fichier)}`}
                    download={fichier}
                    className="flex items-center justify-between gap-3"
                    aria-label={`Télécharger ${fichier}`}
                  >
                    <span className="truncate text-[14px] font-semibold text-[#079bd3]">
                      {fichier}
                    </span>
                    <Image
                      src="/Download 1.svg"
                      alt="Télécharger"
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
