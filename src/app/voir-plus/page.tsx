
"use client";

// Vue délégueur d'une offre : ses tâches (onglets) et les candidats de la tâche active.
// Données : GET /me/offers/:id, GET /me/offers/:id/tasks, GET /tasks/:taskId/applications.
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import { getMyOffers, getOffer } from "@/services/offer.service";
import { getOfferTasks } from "@/services/task.service";
import { getCandidates } from "@/services/application.service";
import { clearDraft, writeDraft } from "@/services/offer-draft";
import { getApiErrorMessage } from "@/services/errors";
import { formatBudget, formatDate, initials } from "@/lib/format";
import type { Offer } from "@/types/offer";
import type { Candidate, Task } from "@/types/task";

// Pastille du score au quiz : vert >= 60, jaune >= 40, rouge en dessous, gris si pas de quiz
function couleurScore(score: number | null): string {
  if (score === null) return "gray";
  if (score >= 60) return "green";
  if (score >= 40) return "yellow";
  return "red";
}

function nomComplet(c: Candidate): string {
  if (!c.candidate) return "Candidat";
  return `${c.candidate.lastName.toUpperCase()} ${c.candidate.firstName}`;
}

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
    gray: "border-gray-300 bg-gray-50 text-gray-500",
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
  const [offre, setOffre] = useState<Offer | null>(null);
  const [taches, setTaches] = useState<Task[]>([]);
  const [tacheActiveId, setTacheActiveId] = useState<string | null>(null);
  const [candidats, setCandidats] = useState<Candidate[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  // Offre : ?offer=<id>, sinon la plus récente du délégueur
  useEffect(() => {
    let annule = false;
    (async () => {
      try {
        let offerId = new URLSearchParams(window.location.search).get("offer");
        if (!offerId) {
          const page = await getMyOffers();
          offerId = page.items[0]?.id ?? null;
        }
        if (!offerId) {
          if (!annule) setErreur("Vous n'avez encore aucune offre.");
          return;
        }
        const [o, t] = await Promise.all([getOffer(offerId), getOfferTasks(offerId)]);
        if (annule) return;
        setOffre(o);
        setTaches(t);
        setTacheActiveId(t[0]?.id ?? null);
      } catch (e) {
        if (!annule) setErreur(getApiErrorMessage(e));
      } finally {
        if (!annule) setChargement(false);
      }
    })();
    return () => {
      annule = true;
    };
  }, []);

  // Candidats de la tâche active
  useEffect(() => {
    if (!tacheActiveId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture du navigateur (sessionStorage, URL) après le montage, pour éviter un écart d'hydratation
      setCandidats([]);
      return;
    }
    let annule = false;
    getCandidates(tacheActiveId)
      .then((c) => {
        if (!annule) setCandidats(c);
      })
      .catch((e) => {
        if (!annule) setErreur(getApiErrorMessage(e));
      });
    return () => {
      annule = true;
    };
  }, [tacheActiveId]);

  const tacheActive = taches.find((t) => t.id === tacheActiveId) ?? null;

  const candidatsFiltres = candidats.filter((candidat) =>
    nomComplet(candidat).toLowerCase().includes(recherche.toLowerCase())
  );

  const preparerAjoutTache = () => {
    if (!offre) return;
    clearDraft();
    writeDraft({ offerId: offre.id, offerName: offre.name, currency: offre.budget.currency });
  };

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
            href={offre ? "/ajout-tache" : "/create-offer"}
            onClick={preparerAjoutTache}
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
                alt={offre?.name ?? "Offre"}
                fill
                sizes="76px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="mb-1 text-[19px] font-bold text-[#171717]">
                {offre?.name ?? (chargement ? "Chargement..." : "")}
              </h1>

              <p className="max-w-[560px] text-[13px] leading-[1.6] text-[#777]">
                {offre?.description ?? ""}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {(offre?.skills ?? []).map((competence) => (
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
                    {formatDate(offre?.nearestDeadline)}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1 text-[12px] font-medium text-green-600">
                    <span>◉</span>
                    Tâches disponibles:
                  </p>
                  <p className="pl-4 text-[13px] font-semibold text-[#222]">
                    {String(offre?.taskCount ?? 0).padStart(2, "0")}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 md:min-w-[195px]">
              <p className="whitespace-nowrap text-[17px] font-bold text-[#222]">
                ♧ {offre ? formatBudget(offre.budget) : ""}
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

        {/* TÂCHES DE L'OFFRE (ONGLETS) */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {taches.map((tache, index) => (
            <button
              key={tache.id}
              type="button"
              onClick={() => setTacheActiveId(tache.id)}
              className={`flex items-center gap-1.5 border-b pb-2 text-[13px] transition ${
                tacheActiveId === tache.id
                  ? "border-[#079bd3] font-semibold text-[#079bd3]"
                  : "border-transparent text-[#c5c5c5] hover:text-[#079bd3]"
              }`}
            >
              <span className="text-[13px]">
                {index % 3 === 0 ? "◉" : index % 3 === 1 ? "◷" : "♧"}
              </span>
              {tache.name}
            </button>
          ))}
        </div>

        {/* CARTE DE LA TÂCHE ACTIVE */}
        {tacheActive && (
        <section className="mb-7 rounded-xl border border-[#8cc9df] bg-[#f9fdff] px-5 py-5 md:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start">

            <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-lg">
              <Image
                src="/Back-end.png"
                alt={tacheActive.name}
                fill
                sizes="76px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="mb-1 text-[16px] font-bold text-[#171717]">
                {tacheActive.name}
              </h2>

              <p className="mb-3 max-w-[490px] text-[13px] leading-[1.55] text-[#777]">
                {tacheActive.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {tacheActive.skills.map((competence) => (
                  <span
                    key={competence.id}
                    className="rounded-full border border-[#8cc9df] bg-white px-2.5 py-1 text-[11px] text-[#555]"
                  >
                    {competence.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-5 md:min-w-[190px]">
              <div className="flex items-center justify-between gap-2">
                <p className="whitespace-nowrap text-[15px] font-bold text-[#222]">
                  ◈ {formatBudget(tacheActive.budget, offre?.budget.currency)}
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
                  {formatDate(tacheActive.deadline)}
                </p>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* CANDIDATS DE LA TÂCHE ACTIVE */}
        <section>
          <div className="grid grid-cols-1 gap-6 px-0 md:grid-cols-2 md:gap-x-6 md:gap-y-6 md:px-2">
            {candidatsFiltres.map((candidat) => (
              <article
                key={candidat.collaboratorId}
                className="min-w-0 rounded-xl bg-white px-5 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.025)]"
              >
                {/* PHOTO ET IDENTITÉ */}
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-full bg-[#e6f5fb] text-[18px] font-bold text-[#079bd3]">
                      {initials(candidat.candidate?.firstName, candidat.candidate?.lastName)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[15px] font-bold text-[#171717]">
                        {nomComplet(candidat)}
                      </h3>

                      <p className="mt-2 flex items-center gap-1 text-[13px] text-[#555]">
                        <IconePersonne />
                        {candidat.candidate?.title ?? "Titre non renseigné"}
                      </p>

                      <p className="mt-2 flex items-center text-[13px] text-[#777]">
                        <span className="text-[15px] text-[#efbd25]">★</span>
                        <span className="ml-1 font-semibold text-[#444]">
                          {candidat.candidate?.averageRating?.toFixed(1) ?? "-"}
                        </span>
                        <span className="ml-2 text-[#999]">
                          ({candidat.candidate?.reviewCount ?? 0} avis)
                        </span>
                      </p>
                    </div>
                  </div>

                    <NoteCandidat
                      note={candidat.quizScore === null ? "-" : String(candidat.quizScore)}
                      couleur={couleurScore(candidat.quizScore)}
                    />
                  </div>


                {/* DESCRIPTION */}
                <p className="mb-4 min-h-[65px] text-[13px] leading-[1.6] text-[#888]">
                  {candidat.motivationMessage ?? candidat.candidate?.biographyExcerpt ?? ""}
                </p>

                {/* VOIR PLUS */}
                <div className="flex justify-center">
                  <Link
                    href={`/collaborateur?task=${tacheActiveId}&collab=${candidat.collaboratorId}`}
                    className="flex h-[39px] w-full max-w-[280px] items-center justify-center rounded-md border border-[#8cc9df] bg-white text-[13px] font-medium text-[#079bd3] transition hover:bg-[#f0faff]"
                  >
                    Voir plus
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {erreur && (
            <p className="py-4 text-center text-sm text-red-600">{erreur}</p>
          )}

          {!chargement && !erreur && candidatsFiltres.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500">
              {taches.length === 0 ? "Aucune tâche dans cette offre." : "Aucun candidat pour cette tâche."}
            </p>
          )}
        </section>
      </main>

      {/* FOOTER COMMUN : INCHANGÉ */}
      <Footer />
    </div>
  );
}