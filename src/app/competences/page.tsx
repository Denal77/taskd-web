
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const suggestions = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Arduino",
  "IA",
  "Développement mobile",
];

export default function CompetencesPage() {
  const [competences, setCompetences] = useState([
    "Web Design",
    "UX/UI Design",
  ]);
  const [niveau, setNiveau] = useState("Expert");
  const [budgetMin, setBudgetMin] = useState("30000");
  const [budgetMax, setBudgetMax] = useState("60000");
  const [devise, setDevise] = useState("XOF");

  const ajouterCompetence = (competence: string) => {
    if (!competences.includes(competence)) {
      setCompetences([...competences, competence]);
    }
  };

  const supprimerCompetence = (competence: string) => {
    setCompetences(competences.filter((item) => item !== competence));
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar active="delegate" />

      <main className="mx-auto max-w-[1240px] px-5 pb-12 pt-8 md:px-8">

        {/* TITRE */}
        <h1 className="mb-10 text-[28px] font-extrabold leading-[1.25] text-[#252525] md:text-[34px]">
          Trouvez le bon collaborateur
          <br />
          qu’il vous faut !
        </h1>

        {/* ÉTAPES DE PROGRESSION */}
        <div className="mb-8 flex max-w-[850px] flex-wrap items-center gap-7 md:gap-9">

          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#54b77a] text-[14px] font-bold text-white">
              ✓
            </span>
            <span className="whitespace-nowrap text-[14px] font-semibold text-[#54b77a]">
              Tâches
            </span>
          </div>

          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#54b77a] text-[14px] font-bold text-white">
              ✓
            </span>
            <span className="whitespace-nowrap text-[14px] font-semibold text-[#54b77a]">
              Pièces jointes
            </span>
          </div>

          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="h-6 w-6 rounded-[5px] bg-[#b9ddc5]" />
            <span className="whitespace-nowrap text-[14px] font-semibold text-[#a9cbb4]">
              Compétences
            </span>
          </div>

          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="h-6 w-6 rounded-[5px] bg-[#f0f0f0]" />
            <span className="whitespace-nowrap text-[14px] text-[#c5c5c5]">
              Tests
            </span>
          </div>
        </div>

        {/* CARTE PRINCIPALE */}
        <section className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[12px] bg-white shadow-sm md:grid-cols-[0.92fr_1.08fr]">

          {/* PHOTO : CONSERVÉE SANS RECADRAGE */}
          <div className="flex min-h-[390px] items-center justify-center bg-[#32b2ed] p-0 md:min-h-[570px]">
            <Image
              src="/Compé.png"
              alt="Collaboratrice TaskD"
              width={900}
              height={1100}
              priority
              className="h-auto w-full object-contain"
            />
          </div>

          {/* FORMULAIRE À DROITE */}
          <div className="flex flex-col justify-center px-6 py-8 md:px-10 md:py-10">

            {/* COMPÉTENCES RECHERCHÉES */}
            <div className="mb-8">
              <label className="mb-3 block text-[16px] font-bold text-[#10213b]">
                Compétences recherchées
              </label>

              <div className="flex min-h-[48px] flex-wrap items-center gap-2 rounded-[6px] border border-[#159bd4] px-3 py-2">
                {competences.map((competence) => (
                  <span
                    key={competence}
                    className="flex items-center gap-2 rounded-[4px] bg-[#f4f7f9] px-3 py-2 text-[13px] text-[#333]"
                  >
                    {competence}

                    <button
                      type="button"
                      onClick={() => supprimerCompetence(competence)}
                      className="text-[17px] text-gray-500 hover:text-red-500"
                      aria-label={`Supprimer ${competence}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              {/* SUGGESTIONS */}
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => ajouterCompetence(suggestion)}
                    className="rounded-full bg-[#f3f4f5] px-3 py-2 text-[12px] text-[#333] transition hover:bg-[#e3f4fc]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* NIVEAU */}
            <div className="mb-7">
              <label className="mb-3 block text-[16px] font-bold text-[#10213b]">
                Niveau
              </label>

              <select
                value={niveau}
                onChange={(e) => setNiveau(e.target.value)}
                className="h-[45px] w-full rounded-[6px] border border-[#d8d8d8] bg-white px-3 text-[14px] text-[#222] outline-none focus:border-[#159bd4]"
              >
                <option value="Débutant">Débutant</option>
                <option value="Intermédiaire">Intermédiaire</option>
                <option value="Expert">Expert</option>
              </select>
            </div>

            {/* BUDGET ALLOUÉ */}
            <div className="mb-8">
              <label className="mb-3 block text-[16px] font-bold text-[#10213b]">
                Budget alloué
              </label>

              <div className="flex items-center gap-2">
                <select
                  value={devise}
                  onChange={(e) => setDevise(e.target.value)}
                  className="h-[42px] rounded-[5px] bg-[#505050] px-3 text-[13px] font-semibold text-white outline-none"
                >
                  <option value="XOF">XOF</option>
                  <option value="EUR">EUR</option>
                  <option value="USD">USD</option>
                </select>

                <input
                  type="number"
                  value={budgetMin}
                  onChange={(e) => setBudgetMin(e.target.value)}
                  className="h-[42px] min-w-0 flex-1 rounded-[5px] border border-[#dedede] px-3 text-[13px] text-[#222] outline-none focus:border-[#159bd4]"
                />

                <span className="text-[14px] text-[#333]">à</span>

                <input
                  type="number"
                  value={budgetMax}
                  onChange={(e) => setBudgetMax(e.target.value)}
                  className="h-[42px] min-w-0 flex-1 rounded-[5px] border border-[#dedede] px-3 text-[13px] text-[#222] outline-none focus:border-[#159bd4]"
                />
              </div>
            </div>

            {/* PLAGE DU BUDGET */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#dedede] pb-4">
              <span className="text-[15px] text-[#777]">
                Plage du budget
              </span>

              <span className="text-[16px] font-extrabold text-[#10213b]">
                {devise} 15000 - 25000
              </span>
            </div>

            {/* BOUTONS DE NAVIGATION */}
            <div className="flex items-center gap-3">
              <Link
                href="/pieces-jointes"
                className="flex h-[43px] flex-1 items-center justify-center rounded-[6px] border border-[#159bd4] text-[14px] font-semibold text-[#159bd4] transition hover:bg-[#eef9fe]"
              >
                Précédent
              </Link>

              <Link
                href="/tests"
                className="flex h-[43px] flex-1 items-center justify-center rounded-[6px] bg-[#0799d8] text-[14px] font-semibold text-white transition hover:bg-[#087fb5]"
              >
                Suivant
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
