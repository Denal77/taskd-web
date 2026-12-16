"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import QuizNavbar from "@/components/QuizNavbar";
import Footer from "@/components/Footer";

export default function PasserQuizPage() {
  const [reponse, setReponse] = useState("Port");
  const router = useRouter();

  const reponses = ["Pont", "Port", "Concentrateur"];

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <QuizNavbar active="tests" />

      <main className="min-h-[calc(100vh-150px)] px-5 pb-14 pt-8 md:px-10">
        <section className="mx-auto min-h-[500px] w-full max-w-[1320px] rounded-[12px] bg-white px-10 py-14 shadow-[0_2px_12px_rgba(0,0,0,0.025)] md:px-16 md:py-14">

          <div className="mx-auto max-w-[950px]">
            <div className="mb-10 flex items-center justify-between">
              <h1 className="text-[22px] font-medium text-[#555]">
                Quiz <strong className="text-[#222]">9/15</strong>
              </h1>

              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#079bd3] border-t-transparent text-[15px] font-bold text-[#079bd3]">
                9
              </div>
            </div>

            <p className="mb-7 text-[16px] leading-[1.7] text-[#222]">
              Quel est le terme de réseautage utilisé à la fois pour désigner
              les répéteurs multiports et un dispositif au centre d&apos;un réseau
              à topologie en étoile?
            </p>

            <div className="flex flex-col gap-4">
              {reponses.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setReponse(option);
                  }}
                  className="flex h-[54px] items-center gap-4 text-left"
                >
                  <span
                    className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[5px] ${
                      reponse === option
                        ? "bg-[#079bd3] text-white"
                        : "bg-[#f0f1f2] text-transparent"
                    }`}
                  >
                    ✓
                  </span>

                  <span className="flex h-full flex-1 items-center rounded-[6px] border border-[#dedede] px-5 text-[15px] text-[#333]">
                    {option}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => router.push("/score")}
                className="h-[52px] w-full max-w-[220px] rounded-[5px] bg-[#079bd3] text-[15px] font-semibold text-white transition hover:bg-[#067eae]"
              >
                Suivant
              </button>


            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
