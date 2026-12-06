
import Image from "next/image";
import Link from "next/link";

type Props = {
  active?: "offres" | "postulants" | "suivi" | "historiques";
};

export default function DashboardNavbar({ active }: Props) {
  const links = [
    { name: "Mes offres", href: "/mes-offres", key: "offres" },
    { name: "Trouver un postulant", href: "/postulants", key: "postulants" },
    { name: "Suivi de tâches", href: "/suivi-taches", key: "suivi" },
    { name: "Historiques", href: "/historiques", key: "historiques" },
  ] as const;

  return (
    <header className="w-full border-b border-[#e9e9e9] bg-white">
      <nav className="mx-auto flex h-[52px] max-w-[1100px] items-center justify-between px-5">

        {/* LOGO TASKD */}
        <Link
          href="/"
          className="relative h-[40px] w-[100px] shrink-0"
        >
          <Image
            src="/logo-taskd.png"
            alt="TaskD"
            fill
            priority
            sizes="100px"
            className="object-contain"
          />
        </Link>

        {/* LIENS DE NAVIGATION */}
        <div className="hidden h-full items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={`relative flex h-full items-center whitespace-nowrap text-[14px] transition ${
                active === link.key
                  ? "font-semibold text-[#079bd3]"
                  : "font-medium text-[#171717] hover:text-[#079bd3]"
              }`}
            >
              {link.name}

              {active === link.key && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#079bd3]" />
              )}
            </Link>
          ))}
        </div>

        {/* ICÔNES ET PROFIL */}
        <div className="flex items-center gap-4 text-[#202020]">

          {/* MESSAGES */}
          <button
            type="button"
            aria-label="Messages"
            className="flex items-center justify-center"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
            </svg>
          </button>

          {/* NOTIFICATIONS */}
          <button
            type="button"
            aria-label="Notifications"
            className="flex items-center justify-center"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>
          </button>

          {/* PHOTO DE PROFIL */}
          <div className="h-[27px] w-[27px] shrink-0 rounded-full bg-[#c9c9c9]" />
        </div>
      </nav>
    </header>
  );
}
