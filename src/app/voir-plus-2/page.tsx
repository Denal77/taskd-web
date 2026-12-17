"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import { browseTasks, getPublicTask } from "@/services/task.service";
import { applyToTask } from "@/services/application.service";
import { getPublicFileLink, toProxyUrl } from "@/services/upload.service";
import { getApiErrorMessage, isUnauthenticated } from "@/services/errors";
import { formatBudget, formatDate } from "@/lib/format";
import type { PublicTaskDetail } from "@/types/task";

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

// Les avis ci-dessus restent des exemples : le backend n'a pas encore de route pour les avis.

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
  const router = useRouter();
  const [tache, setTache] = useState<PublicTaskDetail | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Détail d'une tâche publiée : /voir-plus-2?task=<id> (sinon la plus récente)
  useEffect(() => {
    const taskId = new URLSearchParams(window.location.search).get("task");
    const load = taskId
      ? getPublicTask(taskId)
      : browseTasks().then((page) => {
          if (!page.items[0]) throw new Error("Aucune tâche publiée pour le moment.");
          return getPublicTask(page.items[0].id);
        });
    load.then(setTache).catch((err) => {
      if (isUnauthenticated(err)) router.push("/login");
      else setError(err instanceof Error && !("status" in err) ? err.message : getApiErrorMessage(err));
    });
  }, [router]);

  async function postuler() {
    if (!tache) return;
    setMessage("");
    setError("");
    try {
      await applyToTask(tache.id);
      setTache({ ...tache, myApplicationStatus: "sent" });
      if (tache.quiz.hasQuiz) router.push("/quiz-test");
      else setMessage("Votre candidature a été prise en compte.");
    } catch (err) {
      if (isUnauthenticated(err)) return router.push("/login");
      setError(getApiErrorMessage(err));
    }
  }

  async function telecharger(fileId: string) {
    if (!tache) return;
    try {
      const { url } = await getPublicFileLink(tache.id, fileId);
      window.open(toProxyUrl(url), "_blank");
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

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
                    alt={tache?.name ?? "Tâche"}
                    fill
                    sizes="86px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h1 className="text-[23px] font-bold text-[#171717]">
                    {tache?.name ?? ""}
                  </h1>

                  <p className="mt-2 text-[15px] leading-[1.7] text-[#777]">
                    {tache?.description ?? ""}
                  </p>

                  <h2 className="mt-7 text-[16px] font-bold text-[#222]">
                    Compétences voulues
                  </h2>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {(tache?.skills ?? []).map((tag) => (
                      <span
                        key={tag.id}
                        className="rounded-full bg-[#f1f1f1] px-4 py-2 text-[12px] text-[#444]"
                      >
                        {tag.name}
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
                    {tache?.delegator ? `${tache.delegator.lastName} ${tache.delegator.firstName}` : "—"}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-[14px] text-[#777]">
                    <span className="text-[#079bd3]">▣</span>
                    Budget
                  </p>
                  <p className="ml-6 mt-2 whitespace-nowrap text-[14px] font-bold text-[#222]">
                    {tache ? formatBudget(tache.budget) : "—"}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-2 text-[14px] text-[#777]">
                    <span className="text-[#079bd3]">◷</span>
                    Deadline de tâche
                  </p>
                  <p className="ml-6 mt-2 whitespace-nowrap text-[14px] font-bold text-[#222]">
                    {formatDate(tache?.deadline)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-center md:justify-start md:pl-[104px]">
              <button
                type="button"
                onClick={postuler}
                disabled={!tache || tache.myApplicationStatus !== null}
                className="flex h-[46px] min-w-[160px] items-center justify-center rounded-[5px] bg-[#079bd3] px-6 text-[14px] font-semibold text-white disabled:opacity-60 transition hover:bg-[#067eae]"
              >
                {tache?.myApplicationStatus ? "Candidature envoyée" : "Postuler"}
              </button>
            </div>
            {(message || error) && (
              <p
                role={error ? "alert" : "status"}
                className={`mt-4 text-center text-[13px] md:pl-[104px] md:text-left ${error ? "text-red-600" : "text-[#079bd3]"}`}
              >
                {error || message}
              </p>
            )}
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
                  <span className="text-[#555]">{tache?.delegator?.reviewCount ?? 0} avis</span>
                  <span className="text-[#F5B900]">★</span>
                  <strong className="text-[#222]">{tache?.delegator?.averageRating?.toFixed(1) ?? "-"}</strong>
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
                          Aujourd&apos;hui, 09:27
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
                {tache && tache.files.length === 0 && (
                  <p className="text-[13px] text-[#999]">Aucune pièce jointe.</p>
                )}
                {(tache?.files ?? []).map((fichier) => (
                  <button
                    key={fichier.id}
                    type="button"
                    onClick={() => telecharger(fichier.id)}
                    className="flex w-full items-center justify-between gap-3"
                    aria-label={`Télécharger ${fichier.name}`}
                  >
                    <span className="truncate text-[14px] font-semibold text-[#079bd3]">
                      {fichier.name}
                    </span>
                    <Image
                      src="/Download 1.svg"
                      alt="Télécharger"
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                  </button>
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
