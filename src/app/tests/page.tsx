
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { publishTask } from "@/services/task.service";
import { clearDraft, readDraft } from "@/services/offer-draft";
import { getApiErrorMessage, isUnauthenticated } from "@/services/errors";

type Reponse = {
  id: number;
  texte: string;
  correcte: boolean;
};

type Question = {
  id: number;
  titre: string;
  reponses: Reponse[];
};

export default function TestPage() {
  const router = useRouter();

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      titre: "",
      reponses: [
        { id: 1, texte: "Réponse 1", correcte: false },
        { id: 2, texte: "Réponse 2", correcte: true },
        { id: 3, texte: "Réponse 3", correcte: false },
        { id: 4, texte: "Réponse 4", correcte: true },
      ],
    },
  ]);

  const [questionActive, setQuestionActive] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Publie la tâche créée à l'étape Compétences.
  // Le quiz n'est pas encore enregistré : le backend n'a pas de route pour les questions.
  async function terminer() {
    setError("");
    const { offerId, taskId } = readDraft();
    if (!offerId || !taskId) {
      router.push("/felicitation");
      return;
    }
    setLoading(true);
    try {
      await publishTask(offerId, taskId);
      clearDraft();
      router.push("/felicitation");
    } catch (err) {
      if (isUnauthenticated(err)) return router.push("/login");
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  const question = questions.find((q) => q.id === questionActive);

  // MODIFIER LE TITRE DE LA QUESTION
  const modifierQuestion = (texte: string) => {
    setQuestions((anciennes) =>
      anciennes.map((q) =>
        q.id === questionActive ? { ...q, titre: texte } : q
      )
    );
  };

  // AJOUTER UNE QUESTION
  const ajouterQuestion = () => {
    const nouvelId = Math.max(...questions.map((q) => q.id), 0) + 1;

    setQuestions([
      ...questions,
      {
        id: nouvelId,
        titre: "",
        reponses: [
          { id: 1, texte: "Réponse 1", correcte: false },
          { id: 2, texte: "Réponse 2", correcte: false },
        ],
      },
    ]);

    setQuestionActive(nouvelId);
  };

  // SUPPRIMER UNE QUESTION
  const supprimerQuestion = (id: number) => {
    if (questions.length === 1) return;

    const nouvellesQuestions = questions.filter((q) => q.id !== id);

    setQuestions(nouvellesQuestions);

    if (questionActive === id) {
      setQuestionActive(nouvellesQuestions[0].id);
    }
  };

  // MODIFIER UNE RÉPONSE
  const modifierReponse = (id: number, texte: string) => {
    setQuestions((anciennes) =>
      anciennes.map((q) =>
        q.id === questionActive
          ? {
              ...q,
              reponses: q.reponses.map((r) =>
                r.id === id ? { ...r, texte } : r
              ),
            }
          : q
      )
    );
  };

  // AJOUTER UNE RÉPONSE
  const ajouterReponse = () => {
    if (!question) return;

    const nouvelId =
      Math.max(...question.reponses.map((r) => r.id), 0) + 1;

    setQuestions((anciennes) =>
      anciennes.map((q) =>
        q.id === questionActive
          ? {
              ...q,
              reponses: [
                ...q.reponses,
                {
                  id: nouvelId,
                  texte: `Réponse ${nouvelId}`,
                  correcte: false,
                },
              ],
            }
          : q
      )
    );
  };

  // SUPPRIMER UNE RÉPONSE
  const supprimerReponse = (id: number) => {
    setQuestions((anciennes) =>
      anciennes.map((q) =>
        q.id === questionActive
          ? {
              ...q,
              reponses: q.reponses.filter((r) => r.id !== id),
            }
          : q
      )
    );
  };

  // SÉLECTIONNER UNE BONNE RÉPONSE
  const changerBonneReponse = (id: number) => {
    setQuestions((anciennes) =>
      anciennes.map((q) =>
        q.id === questionActive
          ? {
              ...q,
              reponses: q.reponses.map((r) =>
                r.id === id ? { ...r, correcte: !r.correcte } : r
              ),
            }
          : q
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar active="delegate" />

      <main className="mx-auto max-w-[1240px] px-5 pb-12 pt-8 md:px-8">

        {/* TITRE */}
        <h1 className="mb-10 max-w-[750px] text-[28px] font-extrabold leading-[1.25] text-[#252525] md:text-[34px]">
          Jauger le niveau de vos futurs
          <br />
          collaborateurs pour faire le bon
          <br />
          choix !
        </h1>

        {/* ÉTAPES DE PROGRESSION */}
        <div className="mb-8 flex max-w-[850px] flex-wrap items-center gap-7 md:gap-9">

          {/* TÂCHES */}
          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#54b77a] text-[14px] font-bold text-white">
              ✓
            </span>
            <span className="whitespace-nowrap text-[14px] font-semibold text-[#54b77a]">
              Tâches
            </span>
          </div>

          {/* PIÈCES JOINTES */}
          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#54b77a] text-[14px] font-bold text-white">
              ✓
            </span>
            <span className="whitespace-nowrap text-[14px] font-semibold text-[#54b77a]">
              Pièces jointes
            </span>
          </div>

          {/* COMPÉTENCES */}
          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#54b77a] text-[14px] font-bold text-white">
              ✓
            </span>
            <span className="whitespace-nowrap text-[14px] font-semibold text-[#54b77a]">
              Compétences
            </span>
          </div>

          {/* TESTS */}
          <div className="flex items-center gap-2 border-b-2 border-[#d9eee1] pb-2">
            <span className="h-6 w-6 rounded-[5px] bg-[#b9ddc5]" />
            <span className="whitespace-nowrap text-[14px] font-semibold text-[#a9cbb4]">
              Tests
            </span>
          </div>
        </div>

        {/* CARTE PRINCIPALE */}
        <section className="mx-auto max-w-[1240px] rounded-[12px] bg-white px-5 py-8 shadow-sm md:px-10 md:py-10">

          <div className="mx-auto max-w-[1100px]">

            {/* AJOUTER UNE QUESTION */}
            <div className="mb-5 flex justify-end">
              <button
                type="button"
                onClick={ajouterQuestion}
                className="flex h-[42px] items-center justify-center rounded-[6px] border border-[#159bd4] px-5 text-[14px] font-semibold text-[#159bd4] transition hover:bg-[#eef9fe]"
              >
                + Ajouter une question
              </button>
            </div>

            {/* ZONE DES QUESTIONS */}
            <div className="grid gap-5 md:grid-cols-[210px_1fr]">

              {/* LISTE DES QUESTIONS */}
              <div className="min-h-[300px] rounded-[7px] bg-[#f7f8f9] p-4">

                <h2 className="mb-4 text-[15px] font-bold text-[#10213b]">
                  Mes questions
                </h2>

                <div className="flex flex-col gap-2">
                  {questions.map((q, index) => (
                    <div
                      key={q.id}
                      className={`flex items-center justify-between rounded-[5px] px-3 py-3 ${
                        questionActive === q.id
                          ? "border-l-[4px] border-[#0799d8] bg-[#eaf6fc] font-bold text-[#0799d8]"
                          : "bg-white text-[#333] hover:bg-[#eef3f6]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setQuestionActive(q.id)}
                        className="flex-1 text-left text-[14px]"
                      >
                        Question {index + 1}
                      </button>

                      {questions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => supprimerQuestion(q.id)}
                          className="ml-2 text-[19px] text-[#777] hover:text-red-500"
                          aria-label={`Supprimer la question ${index + 1}`}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* FORMULAIRE DE LA QUESTION */}
              <div className="min-h-[300px] rounded-[7px] bg-[#f7f8f9] p-5 md:p-7">

                {question && (
                  <>
                    {/* INTITULÉ */}
                    <label className="mb-3 block text-[15px] font-bold text-[#10213b]">
                      Intitulé de la question
                    </label>

                    <input
                      type="text"
                      value={question.titre}
                      onChange={(e) => modifierQuestion(e.target.value)}
                      placeholder="Écrivez votre question ici..."
                      className="mb-7 h-[48px] w-full rounded-[6px] border border-[#d8d8d8] bg-white px-4 text-[14px] text-[#333] outline-none placeholder:text-[#999] focus:border-[#159bd4]"
                    />

                    {/* RÉPONSES */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-[16px] font-bold text-[#10213b]">
                        Propositions de réponses
                      </h3>

                      <button
                        type="button"
                        onClick={ajouterReponse}
                        className="h-[38px] rounded-[6px] bg-[#24617d] px-5 text-[13px] font-semibold text-white transition hover:bg-[#194b63]"
                      >
                        + Ajouter une option
                      </button>
                    </div>

                    <p className="mb-4 text-[13px] text-[#777]">
                      Cochez les cases correspondant aux bonnes réponses.
                    </p>

                    <div className="flex flex-col gap-3">
                      {question.reponses.map((reponse, index) => (
                        <div
                          key={reponse.id}
                          className="flex items-center gap-3 rounded-[6px] bg-white p-3"
                        >
                          {/* CASE BONNE RÉPONSE */}
                          <button
                            type="button"
                            onClick={() => changerBonneReponse(reponse.id)}
                            aria-label={
                              reponse.correcte
                                ? "Retirer la bonne réponse"
                                : "Marquer comme bonne réponse"
                            }
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] border text-[15px] font-bold text-white ${
                              reponse.correcte
                                ? "border-[#0799d8] bg-[#0799d8]"
                                : "border-[#c9c9c9] bg-white"
                            }`}
                          >
                            {reponse.correcte ? "✓" : ""}
                          </button>

                          {/* TEXTE DE LA RÉPONSE */}
                          <input
                            type="text"
                            value={reponse.texte}
                            onChange={(e) =>
                              modifierReponse(reponse.id, e.target.value)
                            }
                            placeholder={`Réponse ${index + 1}`}
                            className="h-[43px] min-w-0 flex-1 rounded-[5px] border border-[#dedede] bg-white px-3 text-[14px] text-[#333] outline-none focus:border-[#159bd4]"
                          />

                          {/* SUPPRIMER */}
                          <button
                            type="button"
                            onClick={() => supprimerReponse(reponse.id)}
                            aria-label="Supprimer cette réponse"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] border border-[#e8a39a] text-[20px] text-[#d77b70] transition hover:bg-[#fff0ee]"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-5 text-right text-sm text-red-600">
                {error}
              </p>
            )}

            {/* BOUTON TERMINER */}
            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={terminer}
                disabled={loading}
                className="h-[45px] w-full rounded-[6px] bg-[#0799d8] px-8 text-[15px] font-semibold text-white transition hover:bg-[#087fb5] disabled:opacity-60 sm:w-[180px]"
              >
                {loading ? "Publication..." : "Terminer"}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
