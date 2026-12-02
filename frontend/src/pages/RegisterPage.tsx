
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { useAuth } from "../auth/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Hasło musi zawierać co najmniej 8 znaków.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Hasła nie są identyczne.");
      return;
    }

    setSubmitting(true);

    try {
      await register(name, email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Błąd rejestracji.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F6FA] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1D3B64] text-white">
            <GraduationCap size={30} />
          </div>
          <h1 className="text-2xl font-bold text-[#1D2939]">Utwórz konto</h1>
          <p className="mt-2 text-sm text-gray-500">
            Dołącz do CampusDAO
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Imię i nazwisko
            </label>
            <input
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jan Kowalski"
              className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-[#345C91]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Adres e-mail
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-[#345C91]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Hasło
            </label>
            <input
              type="password"
              required
              minLength={8}
              maxLength={72}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 znaków"
              className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-[#345C91]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Powtórz hasło
            </label>
            <input
              type="password"
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Powtórz hasło"
              className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-gray-800 outline-none focus:border-[#345C91]"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            disabled={submitting}
            className="w-full rounded-xl bg-[#1D3B64] py-3 font-medium text-white transition hover:bg-[#345C91] disabled:opacity-60"
          >
            {submitting ? "Tworzenie konta..." : "Utwórz konto"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Masz już konto?{" "}
          <Link to="/login" className="font-semibold text-[#345C91] hover:underline">
            Zaloguj się
          </Link>
        </p>
      </section>
    </main>
  );
}
