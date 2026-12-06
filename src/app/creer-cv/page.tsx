"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const inputClass =
  "h-[40px] w-full rounded-[5px] border border-[#dedede] bg-white px-3 text-[13px] text-[#333] outline-none focus:border-[#079bd3]";

const labelClass = "mb-2 block text-[13px] font-bold text-[#252525]";

type Experience = {
  nom: string;
  debut: string;
  anneeDebut: string;
  fin: string;
  anneeFin: string;
  activite: string;
};

type Competence = {
  nom: string;
  fonction: string;
};

export default function CreerCVPage() {
  const router = useRouter();
  const [fonction, setFonction] = useState("");
  const [biographie, setBiographie] = useState(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum. Posuere non auctor scelerisque donec cursus turpis in gravida."
  );

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      nom: "Conception de site web",
      debut: "Décembre",
      anneeDebut: "2022",
      fin: "Novembre",
      anneeFin: "2023",
      activite: "Conception de site web",
    },
  ]);

  const [competences, setCompetences] = useState<Competence[]>([
    {
      nom: "Conception de site web",
      fonction: "Conception de site web",
    },
  ]);

  const [message, setMessage] = useState("");

  function modifierExperience(index: number, field: keyof Experience, value: string) {
    setExperiences((items) =>
      items.map((item, i) => i === index ? { ...item, [field]: value } : item)
    );
  }

  function modifierCompetence(index: number, field: keyof Competence, value: string) {
    setCompetences((items) =>
      items.map((item, i) => i === index ? { ...item, [field]: value } : item)
    );
  }

  function enregistrer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cv = { fonction, biographie, experiences, competences };
    localStorage.setItem("taskd-cv", JSON.stringify(cv));
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-[#fafafa] px-5 py-7 md:px-10 md:py-9">
      <div className="mx-auto max-w-[1120px]">

        <Link
          href="/completer-profil"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#222] hover:text-[#079bd3]"
        >
          <span className="text-[20px]">←</span>
          Retour
        </Link>

        <h1 className="mt-5 text-[28px] font-bold leading-tight text-[#202020]">
          Créer votre CV
        </h1>

        <p className="mt-1 max-w-[390px] text-[15px] leading-[1.35] text-[#888]">
          Compléter votre CV vous permettra de vous positionner auprès d'un délégueur de tâche
        </p>

        <form onSubmit={enregistrer}>
          <div className="mx-auto mb-7 mt-10 max-w-[490px]">
            <input
              type="text"
              required
              value={fonction}
              onChange={(e) => setFonction(e.target.value)}
              placeholder="Entrer votre fonction"
              className={inputClass}
            />
          </div>

          <div className="grid items-start gap-7 md:grid-cols-[1.45fr_0.9fr]">

            {/* COLONNE EXPÉRIENCES ET COMPÉTENCES */}
            <div className="space-y-7">

              <section className="rounded-[16px] bg-white px-6 py-7 shadow-[0_3px_20px_rgba(0,0,0,0.025)] sm:px-9">
                <h2 className="mb-7 text-[21px] font-bold text-[#252525]">
                  Expérience
                </h2>

                <div className="space-y-7">
                  {experiences.map((experience, index) => (
                    <div key={index} className="rounded-[5px] border border-[#e1e1e1] p-4">
                      <label className={labelClass}>Nom de l'expérience</label>
                      <input
                        required
                        value={experience.nom}
                        onChange={(e) => modifierExperience(index, "nom", e.target.value)}
                        className={inputClass}
                      />

                      <div className="mt-5 grid grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>Date</label>
                          <div className="grid grid-cols-[1fr_75px] gap-2">
                            <select
                              value={experience.debut}
                              onChange={(e) => modifierExperience(index, "debut", e.target.value)}
                              className={inputClass}
                            >
                              {["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"].map(m => <option key={m}>{m}</option>)}
                            </select>
                            <input
                              value={experience.anneeDebut}
                              onChange={(e) => modifierExperience(index, "anneeDebut", e.target.value)}
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Date</label>
                          <div className="grid grid-cols-[1fr_75px] gap-2">
                            <select
                              value={experience.fin}
                              onChange={(e) => modifierExperience(index, "fin", e.target.value)}
                              className={inputClass}
                            >
                              {["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"].map(m => <option key={m}>{m}</option>)}
                            </select>
                            <input
                              value={experience.anneeFin}
                              onChange={(e) => modifierExperience(index, "anneeFin", e.target.value)}
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>

                      <label className={`${labelClass} mt-5`}>Activité</label>
                      <textarea
                        required
                        value={experience.activite}
                        onChange={(e) => modifierExperience(index, "activite", e.target.value)}
                        className="min-h-[125px] w-full resize-y rounded-[5px] border border-[#dedede] bg-white p-3 text-[13px] outline-none focus:border-[#079bd3]"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setExperiences(items => [...items, {
                    nom: "",
                    debut: "Janvier",
                    anneeDebut: "",
                    fin: "Décembre",
                    anneeFin: "",
                    activite: "",
                  }])}
                  className="mt-4 inline-flex h-[36px] items-center gap-2 rounded-[5px] border border-[#9acfe2] px-3 text-[12px] text-[#168bb8] hover:bg-[#effaff]"
                >
                  ⊞ Ajouter une Expérience
                </button>
              </section>

              <section className="rounded-[16px] bg-white px-6 py-7 shadow-[0_3px_20px_rgba(0,0,0,0.025)] sm:px-9">
                <h2 className="mb-7 text-[21px] font-bold text-[#252525]">
                  Compétence
                </h2>

                <div className="space-y-6">
                  {competences.map((competence, index) => (
                    <div key={index} className="rounded-[5px] border border-[#e1e1e1] p-4">
                      <label className={labelClass}>Nom de la compétence</label>
                      <input
                        required
                        value={competence.nom}
                        onChange={(e) => modifierCompetence(index, "nom", e.target.value)}
                        className={inputClass}
                      />

                      <label className={`${labelClass} mt-5`}>Fonction</label>
                      <textarea
                        required
                        value={competence.fonction}
                        onChange={(e) => modifierCompetence(index, "fonction", e.target.value)}
                        className="min-h-[125px] w-full resize-y rounded-[5px] border border-[#dedede] bg-white p-3 text-[13px] outline-none focus:border-[#079bd3]"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setCompetences(items => [...items, { nom: "", fonction: "" }])}
                  className="mt-4 inline-flex h-[36px] items-center gap-2 rounded-[5px] border border-[#9acfe2] px-3 text-[12px] text-[#168bb8] hover:bg-[#effaff]"
                >
                  ⊞ Ajouter une Expérience
                </button>
              </section>
            </div>

            {/* COLONNE BIOGRAPHIE */}
            <aside className="rounded-[16px] bg-white px-6 py-7 shadow-[0_3px_20px_rgba(0,0,0,0.025)] sm:px-9">
              <h2 className="mb-7 text-[21px] font-bold text-[#252525]">
                Biographie
              </h2>

              <textarea
                required
                value={biographie}
                onChange={(e) => setBiographie(e.target.value)}
                className="min-h-[190px] w-full resize-y rounded-[5px] border border-[#dedede] bg-white p-4 text-[13px] leading-[1.5] text-[#444] outline-none focus:border-[#079bd3]"
              />

              {message && (
                <p role="status" className="mt-4 text-[13px] text-green-700">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="mt-7 flex h-[46px] w-full max-w-[205px] items-center justify-center rounded-[5px] bg-[#079bd3] text-[14px] font-semibold text-white transition hover:bg-[#067eae]"
              >
                Enregistrer
              </button>
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}
