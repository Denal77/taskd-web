
"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function PiecesJointesPage() {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = event.target.files;

    if (selectedFiles) {
      setFiles((previousFiles) => [
        ...previousFiles,
        ...Array.from(selectedFiles),
      ]);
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
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.ppt,.pptx"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

          </div>

          {/* LISTE DES FICHIERS */}
          <div className="flex flex-col justify-between px-6 py-7 md:px-8">

            <div className="max-h-[280px] space-y-4 overflow-y-auto pr-2">

              {/* IMAGES ORIGINALES P 1, P 2 ET P 3 */}
              {[
                { id: 1, image: "/P%201.png" },
                { id: 2, image: "/P%202.png" },
                { id: 3, image: "/P%203.png" },
              ].map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-4 rounded-lg bg-gray-50 p-4"
                >

                  <Image
                    src={file.image}
                    alt={`Pièce jointe ${file.id}`}
                    width={60}
                    height={60}
                    className="h-16 w-16 shrink-0 rounded-lg object-contain"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-gray-800 md:text-[16px]">
                      Container de contenu.jpg
                    </p>

                    <p className="mt-1 text-[14px] text-gray-400">
                      30 mo
                    </p>

                    <div className="mt-3 h-[4px] rounded-full bg-gray-200">
                      <div className="h-full w-2/3 rounded-full bg-sky-500"></div>
                    </div>
                  </div>

                  <span className="text-2xl text-red-500">
                    ×
                  </span>

                </div>
              ))}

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
