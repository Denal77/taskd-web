"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { addJobProfile, getJobProfiles } from "@/services/user.service";
import { getApiErrorMessage } from "@/services/errors";
import type { JobProfile } from "@/types/user";

// Profils métier du collaborateur : GET et POST /me/job-profiles

export default function CompleterProfilPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<number | null>(null);
  const [profiles, setProfiles] = useState<JobProfile[]>([]);
  const [ajout, setAjout] = useState(false);
  const [titre, setTitre] = useState("");
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    getJobProfiles()
      .then((p) => {
        setProfiles(p);
        if (p.length) setSelected(0);
      })
      .catch((e) => setErreur(getApiErrorMessage(e)));
  }, []);

  async function ajouterProfil() {
    if (!ajout) {
      setAjout(true);
      return;
    }
    if (!titre.trim()) return;
    setErreur("");
    try {
      const cree = await addJobProfile(titre.trim());
      setProfiles((current) => [...current, cree]);
      setSelected(profiles.length);
      setTitre("");
      setAjout(false);
    } catch (e) {
      setErreur(getApiErrorMessage(e));
    }
  }

  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-8 md:px-10 md:py-10">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-[1180px] items-center gap-10 md:grid-cols-2 md:gap-12">

        {/* COLONNE GAUCHE */}
        <section className="flex flex-col">
          <Link
            href="/register"
            className="mb-7 inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-[#222] hover:text-[#079bd3]"
          >
            <span className="text-[20px]">←</span>
            Retour
          </Link>

          <h1 className="text-[28px] font-bold leading-tight text-[#202020] md:text-[30px]">
            Complétez votre profil
          </h1>

          <p className="mt-2 max-w-[390px] text-[15px] leading-[1.4] text-[#888]">
            Compléter votre profil vous permettra de vous positionner auprès
            d&apos;un collègue de tâche
          </p>

          <div className="mt-8 w-full max-w-[540px]">
            <Image
              src="/image%209.png"
              alt="Illustration de création de profil"
              width={587}
              height={536}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </section>

        {/* COLONNE DROITE */}
        <section className="flex min-h-[440px] w-full flex-col justify-between rounded-[18px] bg-white px-6 py-10 shadow-[0_4px_25px_rgba(0,0,0,0.025)] sm:px-10 md:px-12">

          <div>
            <div className="space-y-3">
              {profiles.map((profile, index) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setSelected(index)}
                  className={`flex min-h-[62px] w-full items-center overflow-hidden rounded-[5px] text-left transition ${
                    selected === index
                      ? "bg-[#d9f1fb] ring-1 ring-[#079bd3]"
                      : "bg-[#f2faff] hover:bg-[#e5f5fc]"
                  }`}
                >
                  <span className="flex h-[62px] w-[42px] shrink-0 items-center justify-center bg-[#d4effb] text-[16px] font-semibold text-[#079bd3]">
                    {index + 1}
                  </span>

                  <span className="flex-1 px-4 text-[14px] font-semibold text-[#252525]">
                    {profile.title}
                  </span>

                  <span className="px-4 text-[20px] text-[#333]">→</span>
                </button>
              ))}
            </div>

            {profiles.length === 0 && !ajout && (
              <p className="text-[14px] text-[#888]">Ajoutez au moins un profil métier pour continuer.</p>
            )}

            {ajout && (
              <input
                autoFocus
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    ajouterProfil();
                  }
                }}
                placeholder="Ex. Développeur web"
                className="mt-4 h-[44px] w-full rounded-[5px] border border-[#dedede] bg-white px-3 text-[14px] outline-none focus:border-[#079bd3]"
              />
            )}

            {erreur && (
              <p role="alert" className="mt-3 text-[13px] text-red-600">{erreur}</p>
            )}

            <button
              type="button"
              onClick={ajouterProfil}
              className="mt-7 inline-flex h-[38px] items-center gap-2 rounded-[5px] border border-[#9acfe2] px-4 text-[12px] text-[#168bb8] transition hover:bg-[#effaff]"
            >
              <span className="text-[16px]">⊞</span>
              {ajout ? "Enregistrer le profil" : "Ajouter un profil"}
            </button>
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="flex h-[46px] flex-1 items-center justify-center rounded-[5px] border border-[#9acfe2] text-[14px] font-medium text-[#168bb8] transition hover:bg-[#effaff]"
            >
              Précédent
            </Link>

            <button
              type="button"
              disabled={selected === null}
              onClick={() => router.push("/creer-cv")}
              className="flex h-[46px] flex-1 items-center justify-center rounded-[5px] bg-[#079bd3] text-[14px] font-semibold text-white transition hover:bg-[#067eae] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Suivant
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
