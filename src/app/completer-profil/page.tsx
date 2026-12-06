"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CompleterProfilPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<number | null>(null);
  const [profiles, setProfiles] = useState([
    "Expert en sécurité informatique",
    "Informaticien réseau",
  ]);

  function ajouterProfil() {
    setProfiles((current) => [...current, "Nouveau profil"]);
    setSelected(profiles.length);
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
            d'un collègue de tâche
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
                  key={index}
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
                    {profile}
                  </span>

                  <span className="px-4 text-[20px] text-[#333]">→</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={ajouterProfil}
              className="mt-7 inline-flex h-[38px] items-center gap-2 rounded-[5px] border border-[#9acfe2] px-4 text-[12px] text-[#168bb8] transition hover:bg-[#effaff]"
            >
              <span className="text-[16px]">⊞</span>
              Ajouter un profil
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
