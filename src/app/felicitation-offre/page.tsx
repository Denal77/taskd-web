import Image from "next/image";

export default function FelicitationOffrePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f1f1f1] px-6 py-12 md:px-10 md:py-16">
      <section className="flex min-h-[620px] w-full max-w-[650px] flex-col items-center justify-center rounded-[14px] bg-white px-10 py-14 text-center shadow-sm md:px-16 md:py-16">

        <div className="relative mb-6 h-[260px] w-[260px] md:h-[300px] md:w-[300px]">
          <Image
            src="/t%201.png"
            alt="Médaille de félicitation"
            fill
            priority
            sizes="300px"
            className="object-contain"
          />
        </div>

        <h1 className="text-[32px] font-bold text-black md:text-[36px]">
          Félicitation
        </h1>

        <p className="mt-4 text-[16px] leading-[1.6] text-[#999] md:text-[18px]">
          Vous venez d&apos;être sélectionné par
          <br />
          <strong className="text-[#333]">KAKPA Karis</strong> pour l&apos;offre
          <br />
          <strong className="text-[#079bd3]">
            Conception de site Web
          </strong>
        </p>

        <div className="mt-9 flex w-full max-w-[420px] flex-col gap-4">
          <button
            type="button"
            className="h-[54px] w-full rounded-[5px] bg-[#079bd3] text-[16px] font-medium text-white hover:bg-[#067eae]"
          >
            Accepter
          </button>

          <button
            type="button"
            className="h-[54px] w-full rounded-[5px] border border-[#8acde5] bg-white text-[16px] font-medium text-[#078fc3] hover:bg-[#edf9fd]"
          >
            Annuler
          </button>
        </div>

      </section>
    </main>
  );
}
