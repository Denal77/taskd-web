import Image from "next/image";
import Link from "next/link";
import QuizNavbar from "@/components/QuizNavbar";
import Footer from "@/components/Footer";

export default function ScorePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa]">
      <QuizNavbar active="offres" />

      <main className="flex min-h-[calc(100vh-65px-147px)] flex-1 items-center justify-center px-5 py-12 md:py-16">
        <section className="flex w-full max-w-[900px] flex-col items-center text-center">
          <div className="relative mb-5 h-[230px] w-[230px] md:h-[260px] md:w-[260px]">
            <Image
              src="/Score.png"
              alt="Illustration du score obtenu"
              fill
              priority
              sizes="150px"
              className="object-contain"
            />
          </div>

          <h1 className="text-[28px] font-bold leading-tight text-[#171717] md:text-[30px]">
            Votre score:
          </h1>

          <p className="text-[26px] font-bold leading-tight text-[#079bd3] md:text-[28px]">
            65<span className="text-[12px] text-[#171717]">/100</span>
          </p>

          <div className="mt-4 max-w-[520px] text-[14px] leading-[1.55] text-[#929292] md:text-[15px]">
            <p>Le score est en pourcentage.</p>
            <p>
              Si votre score dépasse 50% des résultats, vous avez de fortes
              chances d&apos;être recruté. L&apos;offre vous fera un retour si vous
              êtes sélectionné dans tous les cas.
            </p>
          </div>

          <div className="mt-9 flex w-full max-w-[600px] flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="flex h-[50px] flex-1 items-center justify-center rounded-[5px] border border-[#8acde5] px-4 text-[14px] font-medium text-[#078fc3] transition hover:bg-[#edf9fd]"
            >
              Retour à l&apos;accueil
            </Link>

            <Link
              href="/mes-offres"
              className="flex h-[50px] flex-1 items-center justify-center rounded-[5px] bg-[#079bd3] px-4 text-[14px] font-medium text-white transition hover:bg-[#067eae]"
            >
              Retour aux offres
            </Link>
          </div>

          <Link
            href="/felicitation-offre"
            className="mt-5 flex h-[46px] w-full max-w-[280px] items-center justify-center rounded-[5px] bg-[#079bd3] text-[14px] font-semibold text-white transition hover:bg-[#067eae]"
          >
            Terminer
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
