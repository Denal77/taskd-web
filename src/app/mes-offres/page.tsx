
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DashboardNavbar from "@/components/DashboardNavbar";
import Footer from "@/components/Footer";
import { getMyOffers } from "@/services/offer.service";
import { getApiErrorMessage, isUnauthenticated } from "@/services/errors";
import { formatBudget, formatDate } from "@/lib/format";
import type { Offer } from "@/types/offer";

// Illustrations décoratives, attribuées en boucle aux cartes
const images = ["/N%201.png", "/N%202.png", "/N%203.png", "/N%204.png", "/N%205.png"];

export default function MesOffresPage() {
  const router = useRouter();
  const [recherche, setRecherche] = useState("");
  const [voirPlus, setVoirPlus] = useState(false);
  const [offres, setOffres] = useState<Offer[]>([]);
  const [chargement, setChargement] = useState(true);
  const [error, setError] = useState("");

  // GET /api/offer/me/offers?search=... (recherche à partir de 2 caractères)
  useEffect(() => {
    const timer = setTimeout(() => {
      setChargement(true);
      getMyOffers({ search: recherche })
        .then((page) => {
          setOffres(page.items);
          setError("");
        })
        .catch((err) => {
          if (isUnauthenticated(err)) router.push("/login");
          else setError(getApiErrorMessage(err));
        })
        .finally(() => setChargement(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [recherche, router]);

  const affichees = voirPlus ? offres : offres.slice(0, 5);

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
          {affichees.map((offre, index) => (
            <article
              key={offre.id}
              className="grid min-h-[120px] grid-cols-1 items-center rounded-xl bg-white px-4 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.025)] md:grid-cols-[minmax(0,1fr)_150px]"
            >
              {/* IMAGE ET DESCRIPTION */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-[65px] w-[65px] shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={images[index % images.length]}
                    alt="Illustration de l'offre"
                    fill
                    sizes="65px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="mb-1 text-[15px] font-bold text-[#171717]">
                    <Link href={`/voir-plus?offer=${offre.id}`} className="hover:text-[#079bd3]">
                      {offre.name}
                    </Link>
                  </h2>

                  {offre.description && (
                    <p className="mb-2 max-w-[460px] text-[12px] leading-[1.5] text-[#777]">
                      {offre.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {offre.skills.map((tag) => (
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
                    ◈ {formatBudget(offre.budget)}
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
                    {formatDate(offre.nearestDeadline)}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-green-600">
                    ✓ Tâches disponibles:
                  </p>
                  <p className="pl-3 text-[12px] font-semibold text-[#222]">
                    {String(offre.taskCount).padStart(2, "0")}
                  </p>
                </div>
              </div>
            </article>
          ))}

          {error && (
            <p role="alert" className="py-4 text-center text-sm text-red-600">
              {error}
            </p>
          )}

          {!chargement && !error && affichees.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500">
              Aucune offre trouvée.
            </p>
          )}
        </div>

        {/* VOIR PLUS */}
        <div className="mt-7 mb-8 flex justify-center">
          {offres.length > 5 && !voirPlus ? (
            <button
              type="button"
              onClick={() => setVoirPlus(true)}
              className="text-[14px] font-bold text-black underline"
            >
              Voir plus ...
            </button>
          ) : (
            <Link
              href="/voir-plus"
              className="text-[14px] font-bold text-black underline"
            >
              Voir plus ...
            </Link>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
