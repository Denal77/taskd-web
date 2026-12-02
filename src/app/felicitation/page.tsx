
import Image from "next/image";
import Link from "next/link";

export default function FelicitationPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafafa] px-4 py-8">
      <section className="flex w-full max-w-[410px] flex-col items-center rounded-[9px] border border-[#eeeeee] bg-white px-9 py-9 shadow-sm">

        {/* IMAGE DE LA MÉDAILLE */}
        <div className="mb-3 flex w-full items-center justify-center">
          <Image
            src="/t 1.png"
            alt="Médaille de félicitation"
            width={499}
            height={313}
            priority
            className="h-auto w-[290px] object-contain"
          />
        </div>

        {/* TITRE */}
        <h1 className="mb-3 text-center text-[30px] font-extrabold text-black">
          Félicitation
        </h1>

        {/* DESCRIPTION */}
        <p className="mb-7 text-center text-[15px] leading-[1.6] text-[#888888]">
          Vous venez de créer une tâche.
          <br />
          Continuer à optimiser votre travail en
          <br />
          créant encore plus de tâche
        </p>

        {/* BOUTONS */}
        <div className="flex w-full flex-col gap-2.5">
          <Link
            href="/ajout-tache"
            className="flex h-[45px] w-full items-center justify-center rounded-[5px] bg-[#0799d8] text-[14px] font-medium text-white transition hover:bg-[#087fb5]"
          >
            Ajouter une tâche
          </Link>

          <Link
            href="/create-offer"
            className="flex h-[45px] w-full items-center justify-center rounded-[5px] bg-[#24617d] text-[14px] font-medium text-white transition hover:bg-[#194b63]"
          >
            Ajouter une offre
          </Link>

          <Link
            href="/"
            className="flex h-[45px] w-full items-center justify-center rounded-[5px] border border-[#159bd4] bg-white text-[14px] font-medium text-[#159bd4] transition hover:bg-[#eef9fe]"
          >
            Plus tard
          </Link>
        </div>
      </section>
    </main>
  );
}
