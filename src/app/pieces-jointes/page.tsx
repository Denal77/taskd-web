
"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { getPendingFiles, setPendingFiles } from "@/services/offer-draft";
import { ACCEPTED_FILES, MAX_FILE_SIZE } from "@/services/upload.service";

// Les fichiers sont gardés en mémoire et envoyés au backend à l'étape
// Compétences, juste après la création de la tâche (un fichier se rattache à une tâche existante).
export default function PiecesJointesPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture du navigateur (sessionStorage, URL) après le montage, pour éviter un écart d'hydratation
    setFiles(getPendingFiles());
  }, []);

  useEffect(() => {
    setPendingFiles(files);
  }, [files]);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = event.target.files;
    setError("");

    if (selectedFiles) {
      const allowed = ACCEPTED_FILES.split(",");
      const valid = Array.from(selectedFiles).filter((file) => {
        const ext = "." + (file.name.split(".").pop() || "").toLowerCase();
        if (!allowed.includes(ext)) {
          setError(`${file.name} : type refusé (jpg, png, pdf, docx, ppt, pptx).`);
          return false;
        }
        if (file.size > MAX_FILE_SIZE) {
          setError(`${file.name} : 30 Mo maximum.`);
          return false;
        }
        return true;
      });
      setFiles((previousFiles) => [...previousFiles, ...valid].slice(0, 10));
    }

    event.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((previousFiles) =>
      previousFiles.filter((_, i) => i !== index)
    );
  };

  const formatSize = (size: number) => {
    return size < 1024 * 1024
      ? `${Math.max(1, Math.round(size / 1024))} Ko`
      : `${(size / (1024 * 1024)).toFixed(1)} Mo`;
  };

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <Navbar active="delegate" />

      <section className="mx-auto min-h-[650px] max-w-[1200px] px-6 pb-12 pt-10">

        {/* TITRE */}
        <h1 className="max-w-[650px] text-[30px] font-bold leading-[1.3] text-gray-900 md:text-[34px]">
          Faites parvenir des pièces
          <br />
          jointes nécessaires à votre
          <br />
          collaborateur
        </h1>

        {/* ÉTAPES */}
        <div className="mt-9 flex flex-wrap items-center gap-8 text-[15px] md:text-[16px]">

          <div className="flex items-center gap-3 border-b-2 border-green-500 pb-3 text-green-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-sm text-white">
              ✓
            </span>
            Tâches
          </div>

          <div className="flex items-center gap-3 border-b-2 border-green-500 pb-3 text-green-600">
            <span className="h-4 w-4 rounded bg-green-500/30"></span>
            Pièces jointes
          </div>

          <div className="pb-3 text-gray-300">
            Compétences
          </div>

          <div className="pb-3 text-gray-300">
            Tests
          </div>

        </div>

        {/* CARTE DES PIÈCES JOINTES */}
        <div className="mt-8 grid min-h-[390px] grid-cols-1 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm md:grid-cols-2">

          {/* AJOUT DE FICHIERS */}
          <div className="flex flex-col items-center justify-center border-b border-dashed border-gray-300 px-7 py-14 text-center md:border-b-0 md:border-r">

            <h2 className="text-[23px] font-bold leading-[1.35] text-gray-900 md:text-[25px]">
              Glisser déposer les
              <br />
              images et/ou documents
            </h2>

            <p className="mt-4 text-[15px] text-gray-500 md:text-[16px]">
              format: jpg, png, pdf, docx, ppt
            </p>

            <div className="my-8 flex w-full max-w-[220px] items-center gap-4">
              <span className="h-px flex-1 bg-gray-300"></span>
              <span className="text-[16px] font-medium text-gray-800">
                ou
              </span>
              <span className="h-px flex-1 bg-gray-300"></span>
            </div>

            <label className="flex h-[48px] w-full max-w-[310px] cursor-pointer items-center justify-center rounded-md bg-sky-500 px-6 text-[16px] font-semibold text-white transition hover:bg-sky-600">
              Ajouter un fichier

              <input
                type="file"
                multiple
                accept={ACCEPTED_FILES}
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

          </div>

          {/* LISTE DES FICHIERS */}
          <div className="flex flex-col justify-between px-6 py-7 md:px-8">

            <div className="max-h-[280px] space-y-4 overflow-y-auto pr-2">

              {files.length === 0 && (
                <p className="py-10 text-center text-[14px] text-gray-400">
                  Aucun fichier ajouté (facultatif, 10 fichiers maximum).
                </p>
              )}

              {/* FICHIERS AJOUTÉS */}
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-4 rounded-lg bg-gray-50 p-4"
                >

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-3xl">
                    📄
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-gray-800 md:text-[16px]">
                      {file.name}
                    </p>

                    <p className="mt-1 text-[14px] text-gray-400">
                      {formatSize(file.size)}
                    </p>

                    <div className="mt-3 h-[4px] rounded-full bg-gray-200">
                      <div className="h-full w-full rounded-full bg-sky-500"></div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="text-2xl text-red-500 transition hover:text-red-700"
                    aria-label="Supprimer le fichier"
                  >
                    ×
                  </button>

                </div>
              ))}

            </div>

            {error && (
              <p role="alert" className="mt-4 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* NAVIGATION ENTRE LES ÉTAPES */}
            <div className="mt-9 flex items-center justify-between gap-4">

              <Link
                href="/ajout-tache"
                className="flex h-[46px] flex-1 items-center justify-center rounded-md border border-sky-500 px-5 text-[15px] font-semibold text-sky-600 transition hover:bg-sky-50"
              >
                Précédent
              </Link>

              <Link
                href="/competences"
                className="flex h-[46px] flex-1 items-center justify-center rounded-md bg-sky-500 px-5 text-[15px] font-semibold text-white transition hover:bg-sky-600"
              >
                Suivant
              </Link>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}
