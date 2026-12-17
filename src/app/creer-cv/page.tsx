"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getMyCv, saveMyCv } from "@/services/user.service";
import { getSkills } from "@/services/offer.service";
import { getApiErrorMessage } from "@/services/errors";
import type { Skill } from "@/types/offer";
import type { Cv } from "@/types/user";

// CV du collaborateur : GET /me/cv pour pré-remplir, PUT /me/cv pour tout enregistrer.
// Le backend attend les dates au format AAAA-MM ; une année de fin vide = expérience en cours.
const MOIS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];

function versMois(mois: string, annee: string): string {
  return `${annee.trim()}-${String(MOIS.indexOf(mois) + 1).padStart(2, "0")}`;
}

function depuisMois(valeur: string | null): { mois: string; annee: string } {
  if (!valeur) return { mois: "Décembre", annee: "" };
  const [a, m] = valeur.split("-");
  return { mois: MOIS[Number(m) - 1] ?? "Janvier", annee: a };
}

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
  skillId: string;
  fonction: string;
};

export default function CreerCVPage() {
  const router = useRouter();
  const [fonction, setFonction] = useState("");
  const [biographie, setBiographie] = useState("");

  const [experiences, setExperiences] = useState<Experience[]>([
    { nom: "", debut: "Janvier", anneeDebut: "", fin: "Décembre", anneeFin: "", activite: "" },
  ]);

  const [competences, setCompetences] = useState<Competence[]>([
    { skillId: "", fonction: "" },
  ]);

  const [referentiel, setReferentiel] = useState<Skill[]>([]);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    getSkills().then(setReferentiel).catch((e) => setErreur(getApiErrorMessage(e)));
    getMyCv()
      .then((cv) => {
        setFonction(cv.function);
        setBiographie(cv.biography ?? "");
        if (cv.experiences.length) {
          setExperiences(
            cv.experiences.map((x) => {
              const d = depuisMois(x.start);
              const f = depuisMois(x.end);
              return { nom: x.name, debut: d.mois, anneeDebut: d.annee, fin: f.mois, anneeFin: f.annee, activite: x.activity ?? "" };
            })
          );
        }
        if (cv.skills.length) {
          setCompetences(cv.skills.map((k) => ({ skillId: k.skillId, fonction: k.function })));
        }
      })
      .catch(() => {
        // 404 CV_NOT_FOUND : premier CV, on garde le formulaire vide
      });
  }, []);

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

  async function enregistrer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    setMessage("");
    const cv: Cv = {
      function: fonction.trim(),
      biography: biographie.trim() || null,
      experiences: experiences.map((x) => ({
        name: x.nom.trim(),
        start: versMois(x.debut, x.anneeDebut),
        end: x.anneeFin.trim() ? versMois(x.fin, x.anneeFin) : null,
        activity: x.activite.trim() || null,
      })),
      skills: competences.map((k) => ({ skillId: k.skillId, function: k.fonction.trim() })),
    };
    setEnvoi(true);
    try {
      await saveMyCv(cv);
      setMessage("CV enregistré.");
      router.push("/mes-offres-2");
    } catch (err) {
      setErreur(getApiErrorMessage(err));
    } finally {
      setEnvoi(false);
    }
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
          Compléter votre CV vous permettra de vous positionner auprès d&apos;un délégueur de tâche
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
                      <label className={labelClass}>Nom de l&apos;expérience</label>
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
                              {MOIS.map(m => <option key={m}>{m}</option>)}
                            </select>
                            <input
                              required
                              inputMode="numeric"
                              pattern="[0-9]{4}"
                              placeholder="AAAA"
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
                              {MOIS.map(m => <option key={m}>{m}</option>)}
                            </select>
                            <input
                              inputMode="numeric"
                              pattern="[0-9]{4}"
                              placeholder="En cours"
                              value={experience.anneeFin}
                              onChange={(e) => modifierExperience(index, "anneeFin", e.target.value)}
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>

                      <label className={`${labelClass} mt-5`}>Activité</label>
                      <textarea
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
                      <select
                        required
                        value={competence.skillId}
                        onChange={(e) => modifierCompetence(index, "skillId", e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Choisir une compétence</option>
                        {referentiel.map((s) => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>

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
                  onClick={() => setCompetences(items => [...items, { skillId: "", fonction: "" }])}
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
                maxLength={2000}
                placeholder="Présentez-vous en quelques lignes"
                value={biographie}
                onChange={(e) => setBiographie(e.target.value)}
                className="min-h-[190px] w-full resize-y rounded-[5px] border border-[#dedede] bg-white p-4 text-[13px] leading-[1.5] text-[#444] outline-none focus:border-[#079bd3]"
              />

              {erreur && (
                <p role="alert" className="mt-4 text-[13px] text-red-600">
                  {erreur}
                </p>
              )}

              {message && (
                <p role="status" className="mt-4 text-[13px] text-green-700">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={envoi}
                className="mt-7 flex h-[46px] w-full max-w-[205px] items-center justify-center rounded-[5px] bg-[#079bd3] text-[14px] font-semibold text-white transition hover:bg-[#067eae] disabled:opacity-50"
              >
                {envoi ? "Enregistrement..." : "Enregistrer"}
              </button>
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}
