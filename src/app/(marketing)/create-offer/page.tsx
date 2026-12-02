
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CreateOfferPage() {
  const [budget, setBudget] = useState("30000");
  const [additionalBudget, setAdditionalBudget] = useState("60000");
  const [currency, setCurrency] = useState("XOF");

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation commune */}
      <Navbar active="delegate" />

      {/* Contenu principal */}
      <section className="mx-auto flex min-h-[650px] max-w-6xl flex-col items-center px-6 pt-14">
        <h1
          className="text-center text-3xl font-extrabold text-[#292929] md:text-4xl"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Associez une ou plusieurs tâches
        </h1>

        <p className="mt-3 max-w-2xl text-center text-sm leading-5 text-gray-400">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing
        </p>

        <p className="mt-3 max-w-2xl text-center text-sm leading-5 text-gray-400">
          at convallis justo, pellentesque aliquet.
        </p>

        <div className="mt-10 grid w-full max-w-5xl grid-cols-1 items-start gap-10 md:grid-cols-2">
          {/* Formulaire */}
          <div className="w-full">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Nom de l'offre
            </label>

            <input
              type="text"
              placeholder="Nom de votre offre"
              className="mb-6 h-12 w-full rounded-md border border-gray-300 px-4 text-sm outline-none focus:border-sky-500"
            />

            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Budget général
            </label>

            <div className="flex items-start gap-2">
              <select
                value={currency}
                onChange={(event) => setCurrency(event.target.value)}
                className="h-9 w-[68px] shrink-0 rounded-md bg-[#454545] px-2 text-xs font-semibold text-white outline-none"
              >
                <option value="XOF">XOF</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>

              <div className="flex flex-1 flex-col gap-2">
                <input
                  type="number"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  className="h-9 w-full rounded-md border border-gray-300 px-4 text-sm outline-none focus:border-sky-500"
                />

                <input
                  type="number"
                  value={additionalBudget}
                  onChange={(event) =>
                    setAdditionalBudget(event.target.value)
                  }
                  className="h-9 w-full rounded-md border border-gray-300 px-4 text-sm outline-none focus:border-sky-500"
                />

                <Link
                  href="/ajout-tache"
                  prefetch={true}
                  className="mt-3 inline-flex self-end rounded-md border border-sky-500 px-5 py-3 text-sm font-semibold text-sky-500 transition hover:bg-sky-50"
                >
                  + Ajouter une tâche
                </Link>
              </div>
            </div>
          </div>

          {/* Illustration */}
          <div className="flex w-full items-center justify-center">
            <Image
              src="/Mask%20Group.png"
              alt="Illustration de création d'offre TaskD"
              width={600}
              height={600}
              priority
              className="h-auto w-full max-w-[500px] object-contain"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
