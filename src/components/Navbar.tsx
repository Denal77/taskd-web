
import Image from "next/image";
import Link from "next/link";

type NavbarProps = {
  active?: "tasks" | "delegate" | "about";
};

export default function Navbar({ active }: NavbarProps) {
  const linkStyle = (name: NavbarProps["active"]) =>
    `transition hover:text-sky-500 ${
      active === name ? "text-sky-500" : "text-gray-700"
    }`;

  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        {/* LOGO TASKD EN IMAGE */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo-taskd.png"
            alt="Logo TaskD"
            width={83}
            height={40}
            priority
            className="h-[48px] w-[100px] object-contain"
          />
        </Link>

        {/* LIENS DE NAVIGATION */}
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link href="/#tasks" className={linkStyle("tasks")}>
            Chercher une tâche
          </Link>

          <Link href="/delegate" className={linkStyle("delegate")}>
            Déléguer une tâche
          </Link>

          <Link href="/#about" className={linkStyle("about")}>
            Pourquoi TaskD
          </Link>
        </div>

        {/* BOUTONS */}
        <div className="flex items-center gap-3">
          <Link
            href="/register"
            className="rounded-md border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-800 transition hover:bg-gray-100"
          >
            S&apos;inscrire
          </Link>

          <Link
            href="/login"
            className="rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-600"
          >
            Se connecter
          </Link>
        </div>

      </nav>
    </header>
  );
}
