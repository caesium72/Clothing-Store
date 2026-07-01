import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BackgroundBlobs from "../../components/BackgroundBlobs";
import ThemeToggle from "../../components/ThemeToggle";
import { useAuth } from "../../context/AuthContext";
import { isSupabaseConfigured } from "../../lib/supabaseClient";

export default function AdminLogin() {
  const { signIn, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAdmin) navigate("/admin/products", { replace: true });
  }, [isAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const { error: err } = await signIn(email, password);
    setSubmitting(false);
    if (err) {
      setError(err.message);
      return;
    }
    navigate("/admin/products", { replace: true });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <BackgroundBlobs />
      <ThemeToggle className="absolute right-4 top-4" />

      <div className="glass-panel-strong w-full max-w-sm rounded-[2rem] p-8">
        <p className="font-display text-center text-2xl text-[color:var(--ink)]">Voile Atelier</p>
        <p className="mt-1 text-center text-sm text-[color:var(--ink-muted)]">Admin sign in</p>

        {!isSupabaseConfigured && (
          <p className="mt-4 rounded-xl bg-amber-500/10 p-3 text-xs text-amber-600">
            Supabase isn't connected yet. Add your project URL and anon key to{" "}
            <code>.env.local</code> to enable sign in.
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
              placeholder="you@voileatelier.example"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[color:var(--ink)]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded-full bg-[color:var(--brand)] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <Link to="/" className="mt-6 block text-center text-sm text-[color:var(--ink-muted)] hover:underline">
          ← Back to store
        </Link>
      </div>
    </div>
  );
}
