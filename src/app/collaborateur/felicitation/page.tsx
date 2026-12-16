"use client";

import Link from "next/link";

export default function FelicitationCollaborateurPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#e7e7e7] px-4 py-8">
      <section className="flex min-h-[390px] w-full max-w-[420px] flex-col items-center rounded-[14px] bg-white px-10 pb-10 pt-9 shadow-sm">
        {/* COCHE ET ÉTOILES */}
        <div className="relative flex h-[150px] w-[210px] items-center justify-center">
          <div className="absolute h-[130px] w-[130px] rounded-full bg-[#f8f9f8]" />

          <svg
            viewBox="0 0 100 80"
            className="relative z-10 h-[120px] w-[150px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17 39 L36 57 L78 13"
              stroke="#55B66A"
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="absolute left-[8px] top-[8px] text-[19px] text-[#F3C42E]">★</span>
          <span className="absolute right-[4px] top-[30px] text-[24px] text-[#F3C42E]">★</span>
          <span className="absolute left-[14px] bottom-[8px] text-[13px] text-[#F3C42E]">★</span>
        </div>

        <h1 className="mt-4 text-center text-[28px] font-bold text-black">
          Félicitation
        </h1>

        <p className="mt-3 text-center text-[16px] leading-[24px] text-[#888]">
          Vous venez d&apos;ajouter un collaborateur à votre niche de travail
        </p>

        <Link
          href="/mes-offres"
          className="mt-9 flex h-[42px] w-full items-center justify-center rounded-[6px] bg-[#079bd3] text-[16px] font-medium text-white transition hover:bg-[#067eae]"
        >
          Okay
        </Link>
      </section>
    </main>
  );
}
