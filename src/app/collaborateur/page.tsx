
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";

const avis = [
  {
    image: "/GADO Renée.png",
    nom: "GADO Renée",
    poste: "Expert en cybersécurité",
    note: 4,
  },
  {
    image: "/ADAMA Traoré.png",
    nom: "ADAMA Traoré",
    poste: "DG de la banque TANG",
    note: 3,
  },
  {
    image: "/AISSATOU Tama.png",
    nom: "AISSATOU Tama",
    poste: "Assistante clientèle",
    note: 4,
  },
  {
    image: "/ADAMA Traoré2.png",
    nom: "ADAMA Traoré",
    poste: "DG de la banque TANG",
    note: 3,
  },
];

const experiences = [
  {
    titre: "JFRH Entreprise",
    poste: "Expert en cybersécurité",
    periode: "Septembre 2017 - Aujourd'hui",
  },
  {
    titre: "JFRH Entreprise",
    poste: "Expert en cybersécurité",
    periode: "Septembre 2017 - Aujourd'hui",
  },
  {
    titre: "JFRH Entreprise",
    poste: "Expert en cybersécurité",
    periode: "Septembre 2017 - Aujourd'hui",
  },
];

const formations = [
  {
    titre: "Ecole polytechnique d'Abomey Calavi",
    poste: "Diplôme d'ingénieur informatique",
    periode: "Septembre 2017 - Aujourd'hui",
  },
  {
    titre: "Ecole secondaire les rois",
    poste: "Obtention du Baccalauréat",
    periode: "Septembre 2017 - Aujourd'hui",
  },
  {
    titre: "JFRH Entreprise",
    poste: "Expert en cybersécurité",
    periode: "Septembre 2017 - Aujourd'hui",
  },
];

function Etoiles({ note }: { note: number }) {
  return (
    <span className="inline-flex items-center text-[16px] tracking-[2px]">
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          style={
            index < note
              ? { color: "#f5bd28" }
              : {
                  color: "#ffffff",
                  WebkitTextStroke: "0.6px #d0d0d0",
                }
          }
        >
          ★
        </span>
      ))}
    </span>
  );
}

function LignePortfolio({
  titre,
  poste,
  periode,
}: {
  titre: string;
  poste: string;
  periode: string;
}) {
  return (
    <div className="relative border-l border-[#c8c8c8] pb-5 pl-4 last:pb-1">
      <span className="absolute -left-[4px] top-1 h-[7px] w-[7px] rounded-full bg-[#b9b9b9]" />
      <h4 className="text-[15px] font-bold text-[#242424]">{titre}</h4>
      <p className="mt-1 text-[15px] text-[#555]">{poste}</p>
      <p className="mt-1 text-[14px] text-[#999]">{periode}</p>
    </div>
  );
}

export default function CollaborateurPage() {
  const router = useRouter();
  const [actionMessage, setActionMessage] = useState("");

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <DashboardNavbar active="offres" />

      <main className="mx-auto w-full max-w-[1200px] px-6 pb-24 pt-8">
        {/* RETOUR */}
        <Link
          href="/voir-plus"
          className="mb-5 inline-flex items-center gap-2 text-[13px] font-medium text-[#333] hover:text-[#079bd3]"
        >
          <span className="text-[19px]">←</span>
          Retour
        </Link>

        {/* PROFIL DU COLLABORATEUR */}
        <section className="rounded-xl bg-white px-8 py-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:px-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-5">
              <div className="relative h-[140px] w-[140px] min-h-[140px] min-w-[140px] shrink-0 overflow-hidden rounded-full aspect-square" style={{ borderRadius: "50%", clipPath: "circle(50% at 50% 50%)" }}>
                <Image
                  src="/HESSANON Jim.png"
                  alt="HESSANON Jim"
                  fill
                  sizes="140px"
                  className="object-cover" style={{ borderRadius: "50%", clipPath: "circle(50% at 50% 50%)" }}
                  priority
                />
              </div>

              <div className="min-w-0">
                <h1 className="text-[26px] font-bold text-[#172334]">
                  HESSANON <span className="font-normal">Jim</span>
                </h1>

                <div className="mt-4 space-y-3 text-[16px] text-[#555]">
                  <p className="flex items-center gap-2">
                    <Image
                      src="/Vector (Stroke).svg"
                      alt="Messagerie"
                      width={19}
                      height={19}
                    />
                    Expert en cybersécurité
                  </p>

                  <p className="flex items-center gap-2">
                    <Image
                      src="/Office Bag.svg"
                      alt="Email"
                      width={19}
                      height={19}
                    />
                    Jimhessanon@gmail.com
                  </p>

                  <p className="flex items-center gap-2">
                    <Image
                      src="/Vector.svg"
                      alt="Téléphone"
                      width={19}
                      height={19}
                    />
                    +229 61000000
                  </p>
                </div>
              </div>
            </div>

            {/* SCORE QUIZ */}
            <div className="flex justify-center md:px-5">
              <div
                className="flex h-[140px] w-[140px] items-center justify-center rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, #079bd3 0deg 150deg, #f3bd27 150deg 234deg, #eeeeee 234deg 360deg)",
                }}
              >
                <div className="flex h-[116px] w-[116px] flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-[27px] font-bold text-[#172334]">
                    65%
                  </span>
                  <span className="text-[15px] text-[#555]">quiz</span>
                </div>
              </div>
            </div>
          </div>

          {/* BOUTONS CLIQUABLES SANS REDIRECTION */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => router.push("/collaborateur/felicitation")}
              className="flex h-[48px] items-center justify-center rounded-md bg-[#079bd3] text-[16px] font-medium text-white transition hover:bg-[#067eae] active:scale-[0.98]"
            >
              Accepter
            </button>

            <button
              type="button"
              onClick={() => setActionMessage("Nouveau quiz demandé.")}
              className="flex h-[48px] items-center justify-center rounded-md bg-[#24617a] text-[16px] font-medium text-white transition hover:bg-[#194b60] active:scale-[0.98]"
            >
              Nouveau quiz
            </button>

            <button
              type="button"
              onClick={() => setActionMessage("Candidature refusée.")}
              className="flex h-[48px] items-center justify-center rounded-md border border-[#8cc9df] bg-white text-[14px] font-medium text-[#079bd3] transition hover:bg-[#eefaff] active:scale-[0.98]"
            >
              Refuser
            </button>
          </div>

          {actionMessage && (
            <p
              role="status"
              className="mt-3 text-center text-[14px] font-medium text-[#079bd3]"
            >
              {actionMessage}
            </p>
          )}

          {/* STATISTIQUES */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-md bg-[#eaf8f0] px-4 py-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d1ecdd] text-[23px] text-[#64b58a]">
                ◎
              </span>
              <div>
                <p className="text-[23px] font-bold text-[#263b3a]">45</p>
                <p className="text-[15px] text-[#555]">Tâches réalisées</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-md bg-[#fff8e6] px-4 py-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ffedbd] text-[23px] text-[#e8b936]">
                ♜
              </span>
              <div>
                <p className="text-[23px] font-bold text-[#263b3a]">45</p>
                <p className="text-[15px] text-[#555]">Recommandations</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-md bg-[#fff2e9] px-4 py-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ffe0ca] text-[23px] text-[#ef9e67]">
                ◷
              </span>
              <div>
                <p className="text-[23px] font-bold text-[#263b3a]">45</p>
                <p className="text-[15px] text-[#555]">Heures de travail</p>
              </div>
            </div>
          </div>
        </section>

        {/* NOTES ET PORTFOLIO */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 md:grid-cols-[1.15fr_0.85fr]">
          {/* NOTES ET AVIS */}
          <section className="rounded-xl bg-white px-6 py-6 shadow-[0_2px_12px_rgba(0,0,0,0.025)]">
            <div className="flex flex-wrap items-center gap-3 border-b border-[#eeeeee] pb-4">
              <h2 className="text-[22px] font-bold text-[#172334]">
                Notes et avis
              </h2>
              <span className="text-[14px] text-[#777]">(54 avis)</span>
              <span className="text-[13px] text-[#f5bd28]">★</span>
              <span className="text-[11px] font-semibold text-[#444]">4.0</span>
            </div>

            <div className="pt-4">
              {avis.map((personne, index) => (
                <article
                  key={`${personne.nom}-${index}`}
                  className="mb-4 flex gap-3 last:mb-0"
                >
                  <div className="relative h-[54px] w-[54px] shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={personne.image}
                      alt={personne.nom}
                      fill
                      sizes="54px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[15px] font-bold text-[#222]">
                        {personne.nom}
                      </h3>
                      <span className="text-[14px] text-[#777]">
                        | {personne.poste}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-2 text-[12px]">
                      <Etoiles note={personne.note} />
                      <span className="text-[#999]">
                        09 : 27 Aujourd'hui
                      </span>
                    </div>

                    <p className="mt-2 text-[14px] leading-[1.8] text-[#777]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Ac augue ut adipiscing est magna turpis praesent volutpat.
                      Amet, id eget aenean viverra a pulvinar.
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PORTFOLIO */}
          <section className="rounded-xl bg-white px-6 py-6 shadow-[0_2px_12px_rgba(0,0,0,0.025)]">
            <div className="flex items-center justify-between gap-3 border-b border-[#eeeeee] pb-4">
              <h2 className="text-[22px] font-bold text-[#172334]">
                Portfolio
              </h2>

              <button
                type="button"
                onClick={() =>
                  setActionMessage("Le CV n'est pas encore disponible.")
                }
                className="flex h-[42px] items-center justify-center rounded-md border border-[#8cc9df] px-3 text-[14px] font-medium text-[#079bd3] transition hover:bg-[#eefaff] active:scale-[0.98]"
              >
                Télécharger CV
              </button>
            </div>

            <div className="pt-5">
              <h3 className="mb-4 text-[14px] font-bold uppercase text-[#079bd3]">
                Expériences professionnelles
              </h3>

              {experiences.map((experience, index) => (
                <LignePortfolio
                  key={`experience-${index}`}
                  titre={experience.titre}
                  poste={experience.poste}
                  periode={experience.periode}
                />
              ))}
            </div>

            <div className="mt-7">
              <h3 className="mb-4 text-[14px] font-bold uppercase text-[#079bd3]">
                Formation académique
              </h3>

              {formations.map((formation, index) => (
                <LignePortfolio
                  key={`formation-${index}`}
                  titre={formation.titre}
                  poste={formation.poste}
                  periode={formation.periode}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
