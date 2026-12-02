
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const steps = ["Tâches", "Pièces jointes", "Compétences", "Tests"];

export default function AjoutTachePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar active="delegate" />

      <section className="mx-auto max-w-6xl px-6 pb-12 pt-8">
        <h1 className="max-w-[650px] text-3xl font-extrabold leading-tight text-[#292929] md:text-4xl">
          Déchargez-vous de vos tâches et
          <br />
          confiez-les à des collaborateurs
        </h1>

        {/* ÉTAPES */}
        <div className="mt-12 flex w-full max-w-[650px] items-center justify-between border-b border-gray-200">
          {steps.map((step, index) => (
            <div
              key={step}
              className={`border-b-4 px-2 pb-3 text-center text-sm md:text-base ${
                index === 0
                  ? "border-[#a9dcb5] font-semibold text-[#a9dcb5]"
                  : "border-transparent text-gray-400"
              }`}
            >
              {step}
            </div>
          ))}
        </div>

        {/* CARTE */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">

          {/* IMAGE À GAUCHE */}
          <div className="flex min-h-[350px] items-center justify-center overflow-hidden">
            <Image
              src="/Vf.png"
              alt="Illustration des deux collaborateurs"
              width={456}
              height={546}
              priority
              className="h-auto max-h-[420px] w-auto max-w-full object-contain"
            />
          </div>

          {/* FORMULAIRE À DROITE */}
          <form className="flex w-full flex-col gap-5">
            <div>
              <label
                htmlFor="task-name"
                className="mb-2 block text-sm font-semibold text-[#101a30]"
              >
                Donnez un nom à la tâche
              </label>
              <input
                id="task-name"
                type="text"
                placeholder="Ex : Conception de site web"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="task-description"
                className="mb-2 block text-sm font-semibold text-[#101a30]"
              >
                Décrivez un peu plus la tâche à faire
              </label>
              <textarea
                id="task-description"
                rows={5}
                placeholder="Décrivez la tâche à réaliser..."
                className="w-full resize-none rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="deadline"
                className="mb-2 block text-sm font-semibold text-[#101a30]"
              >
                Deadline
              </label>
              <input
                id="deadline"
                type="date"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-sky-500"
              />
            </div>

            {/* BOUTON SUIVANT */}
            <div className="flex justify-end">
              <Link
                href="/pieces-jointes"
                className="rounded-md bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
              >
                Suivant
              </Link>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
