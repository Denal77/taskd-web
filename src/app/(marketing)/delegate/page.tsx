
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function DelegatePage() {
  return (
    <main className="min-h-screen bg-white">

      {/* NAVIGATION */}
      <header className="w-full border-b border-gray-100 bg-white">
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5">

          {/* LOGO TASKD CLIQUABLE */}
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/logo-taskd.png"
              alt="Logo TaskD"
              width={120}
              height={45}
              priority
              className="h-[40px] w-[100px] object-contain"
            />
          </Link>

          {/* MENU */}
          <div className="hidden items-center gap-8 text-sm font-medium text-gray-700 md:flex">

            <Link
              href="/tasks"
              className="transition hover:text-sky-500"
            >
              Chercher une tâche
            </Link>

            <Link
              href="/delegate"
              className="text-sky-500"
            >
              Déléguer une tâche
            </Link>

            <Link
              href="/#about"
              className="transition hover:text-sky-500"
            >
              Pourquoi TaskD
            </Link>

          </div>

          {/* AUTHENTIFICATION */}
          <div className="flex items-center gap-3">

            <Link
              href="/register"
              className="rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-600"
            >
              S&apos;inscrire
            </Link>

            <Link
              href="/login"
              className="rounded-md border border-sky-500 px-4 py-2 text-sm font-semibold text-sky-500 transition hover:bg-sky-50"
            >
              Se connecter
            </Link>

          </div>

        </nav>
      </header>

      {/* CONTENU PRINCIPAL */}
      <section className="flex min-h-[650px] flex-col items-center px-6 pt-16 text-center">

        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
          Déléguez vos tâches,
          <br />
          restez productif
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-gray-500 md:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Adipiscing at convallis justo, pellentesque aliquet.
        </p>

        {/* BOUTON CRÉER UNE OFFRE */}
        <Link
          href="/create-offer"
          className="mt-8 rounded-md bg-sky-500 px-8 py-4 text-sm font-semibold text-white transition hover:bg-sky-600"
        >
          Créer une offre
        </Link>

        {/* ILLUSTRATION */}
        <div className="mt-12 w-full max-w-[560px]">

          <Image
            src="/image%207.png"
            alt="Illustration de la plateforme TaskD"
            width={790}
            height={600}
            priority
            className="h-auto w-full object-contain"
          />

        </div>

      </section>

      {/* FOOTER COMMUN TASKD */}
      <Footer />

    </main>
  );
}
