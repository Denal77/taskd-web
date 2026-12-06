import Image from "next/image";
import Link from "next/link";

export default function QuizTestPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#e8e8e8] px-6 py-12">
      <section className="flex min-h-[500px] w-full max-w-[560px] flex-col items-center justify-center rounded-[16px] bg-white px-12 py-10 text-center shadow-sm">

        <div className="relative h-[220px] w-[220px]">
          <Image
            src="/Quiz.png"
            alt="Quiz test"
            fill
            sizes="220px"
            className="object-contain"
          />
        </div>

        <h1 className="mt-4 text-[30px] font-bold text-[#171717]">
          Quiz test
        </h1>

        <p className="mt-3 max-w-[430px] text-[17px] leading-[1.6] text-[#999]">
          Vous serez soumis à un petit test pour affirmer vos compétences
        </p>

        <Link
          href="/passer-quiz"
          className="mt-10 flex h-[52px] w-full max-w-[380px] items-center justify-center rounded-[6px] bg-[#079bd3] text-[16px] font-medium text-white transition hover:bg-[#067eae]"
        >
          Okay
        </Link>

      </section>
    </main>
  );
}
