"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import { getSkills } from "@/services/offer.service";
import { browseTasks } from "@/services/task.service";
import { applyToTask } from "@/services/application.service";
import { getApiErrorMessage, isUnauthenticated } from "@/services/errors";
import { formatBudget, formatDate } from "@/lib/format";
import type { Skill } from "@/types/offer";
import type { PublicTaskCard } from "@/types/task";

// Vue collaborateur : tâches publiées (GET /api/offer/tasks) et candidature
export default function MesOffresDeuxPage() {
  const router = useRouter();
  const [recherche, setRecherche] = useState("");
  // Catégories = référentiel des compétences (GET /api/offer/skills)
  const [categories, setCategories] = useState<Skill[]>([]);
  const [categorieActive, setCategorieActive] = useState("");
  const [offresFiltrees, setOffresFiltrees] = useState<PublicTaskCard[]>([]);
  const [chargement, setChargement] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getSkills().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setChargement(true);
      browseTasks({ search: recherche, skillIds: categorieActive ? [categorieActive] : [] })
        .then((page) => {
          setOffresFiltrees(page.items);
          setError("");
        })
        .catch((err) => {
          if (isUnauthenticated(err)) router.push("/login");
          else setError(getApiErrorMessage(err));
        })
        .finally(() => setChargement(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [recherche, categorieActive, router]);

  async function postuler(task: PublicTaskCard) {
    setMessage("");
    setError("");
    try {
      await applyToTask(task.id);
      setOffresFiltrees((items) =>
        items.map((item) => (item.id === task.id ? { ...item, myApplicationStatus: "sent" } : item))
      );
      setMessage("Votre candidature a été prise en compte.");
    } catch (err) {
      if (isUnauthenticated(err)) return router.push("/login");
      setError(getApiErrorMessage(err));
    }
  }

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
                key={categorie.id}
                type="button"
                onClick={() =>
                  setCategorieActive(
                    categorieActive === categorie.id ? "" : categorie.id
                  )
                }
                className={`rounded-full px-3 py-1.5 text-[11px] transition ${
                  categorieActive === categorie.id
                    ? "bg-[#e9e9e9] font-bold text-[#222]"
                    : "bg-transparent text-[#444] hover:bg-[#eeeeee]"
                }`}
              >
                {categorie.name}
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
                        {offre.name}
                      </h2>

                      <p className="mt-2 max-w-[540px] text-[13px] leading-[1.55] text-[#777]">
                        {offre.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {offre.skills.map((tag) => (
                          <span
                            key={tag.id}
                            className="rounded-full bg-[#f1f1f1] px-3 py-1 text-[10px] text-[#444]"
                          >
                            {tag.name}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                          href={`/voir-plus-2?task=${offre.id}`}
                          className="flex h-[39px] min-w-[135px] items-center justify-center rounded-[5px] border border-[#079bd3] px-5 text-[12px] font-medium text-[#079bd3] transition hover:bg-[#effaff]"
                        >
                          Voir plus
                        </Link>

                        <button
                          type="button"
                          onClick={() => postuler(offre)}
                          disabled={offre.myApplicationStatus !== null}
                          className="flex h-[39px] min-w-[135px] items-center justify-center rounded-[5px] bg-[#079bd3] px-5 text-[12px] font-semibold text-white transition hover:bg-[#067eae] disabled:opacity-60"
                        >
                          {offre.myApplicationStatus ? "Candidature envoyée" : "Postuler"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* PARTIE DROITE */}
                  <div className="flex flex-col gap-5 pt-1 md:pl-3">
                    <div className="flex items-center gap-2 text-[14px] font-bold text-[#202020]">
                      <span className="text-[15px]">♧</span>
                      {formatBudget(offre.budget)}
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-[12px] text-[#777]">
                        <span>◷</span>
                        Deadline de tâche
                      </p>
                      <p className="ml-5 mt-1 text-[12px] font-semibold text-[#252525]">
                        {formatDate(offre.deadline)}
                      </p>
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-[12px] text-[#777]">
                        <span>♙</span>
                        Délégueur de tâche
                      </p>
                      <p className="ml-5 mt-1 text-[12px] font-semibold text-[#252525]">
                        {offre.delegator ? `${offre.delegator.firstName} ${offre.delegator.lastName}` : "—"}
                      </p>
                    </div>
                  </div>
                </article>
              ))}

              {!chargement && offresFiltrees.length === 0 && (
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

          {error && (
            <p role="alert" className="mt-5 text-center text-[13px] text-red-600">
              {error}
            </p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
