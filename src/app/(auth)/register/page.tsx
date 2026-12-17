"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { register, getAuthErrorMessage, type UserRole } from "@/services/auth.service";

const inputClass =
  "h-12 w-full rounded-md border border-[#e0e0e0] bg-white px-5 text-[13px] text-[#1e1e1e] outline-none transition placeholder:text-gray-400 focus:border-[#008fe5] focus:ring-1 focus:ring-[#008fe5]";

const labelClass = "mb-3 block text-[15px] font-bold text-[#1e1e1e]";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);

    try {
      const user = await register({
        lastName: String(form.get("nom") || "").trim(),
        firstName: String(form.get("prenoms") || "").trim(),
        phoneNumber: String(form.get("telephone") || "").replace(/\s/g, ""),
        email: String(form.get("email") || "").trim(),
        profession: String(form.get("profession") || "").trim(),
        password: String(form.get("password") || ""),
        acceptCgu: true,
        role: String(form.get("role")) as UserRole,
      });

      if (user.roles.includes("collaborator")) {
        router.push("/completer-profil");
      } else {
        router.push("/mes-offres");
      }
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-12 md:grid-cols-2 md:gap-[7%]">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1e1e1e] transition hover:text-[#008fe5]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Retour
          </Link>

          <h1 className="mt-8 text-3xl font-bold text-[#1e1e1e]">
            Inscrivez-vous ici
          </h1>
          <p className="mt-2 max-w-[400px] text-lg leading-snug text-gray-500">
            Bénéficiez de toutes les honneurs dont vous avez besoin
          </p>

          <Image
            src="/rocket.jpeg"
            alt="Illustration : un personnage sur une fusée"
            width={590}
            height={727}
            priority
            className="mt-8 hidden h-auto w-full max-w-[544px] md:block"
          />
        </div>

        <div className="rounded-[28px] bg-white px-6 py-9 shadow-[0_4px_30px_rgba(0,0,0,0.05)] sm:px-14">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="nom" className={labelClass}>Nom</label>
                <input
                  id="nom"
                  name="nom"
                  type="text"
                  required
                  autoFocus
                  autoComplete="family-name"
                  placeholder="Votre nom"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="prenoms" className={labelClass}>Prénoms</label>
                <input
                  id="prenoms"
                  name="prenoms"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="Vos prénoms"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="telephone" className={labelClass}>Téléphone</label>
              <input
                id="telephone"
                name="telephone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="Ex : +229 97 00 00 00"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="vous@exemple.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="profession" className={labelClass}>Profession</label>
              <input
                id="profession"
                name="profession"
                type="text"
                required
                autoComplete="organization-title"
                placeholder="Votre profession"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>Mot de passe</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="8 caractères minimum"
                className={inputClass}
              />
            </div>

            <div>
              <p className={labelClass}>Je souhaite m&apos;inscrire en tant que :</p>
              <div className="space-y-3 text-sm text-[#1e1e1e]">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="role"
                    value="delegator"
                    required
                    className="h-4 w-4 accent-[#008fe5]"
                  />
                  Délégueur
                </label>
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="role"
                    value="collaborator"
                    required
                    className="h-4 w-4 accent-[#008fe5]"
                  />
                  Collaborateur
                </label>
              </div>
            </div>

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-[13px] text-gray-600">
                <input
                  type="checkbox"
                  name="cgu"
                  required
                  className="mt-1 h-4 w-4 accent-[#008fe5]"
                />
                <span>J&apos;accepte les conditions générales d&apos;utilisation (CGU).</span>
              </label>
            </div>

            <div>
              {error && (
                <p
                  role="alert"
                  className="mb-4 rounded-md bg-red-50 px-3 py-2 text-xs text-red-600"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-[#008fe5] text-[15px] font-semibold text-white transition hover:bg-[#0079c4] disabled:cursor-not-allowed disabled:opacity-60 sm:w-[242px]"
              >
                {loading ? "Veuillez patienter…" : "S'inscrire"}
              </button>

              <p className="mt-7 text-[13px] text-gray-500">
                Déjà inscrit?{" "}
                <Link
                  href="/login"
                  className="text-[#008fe5] underline underline-offset-2"
                >
                  Connectez-vous ici
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
