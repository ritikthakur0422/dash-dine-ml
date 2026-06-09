import { createFileRoute, Link, useNavigate, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { signup, getSession } from "@/lib/auth";
import { UtensilsCrossed } from "lucide-react";

export const Route = createFileRoute("/signup")({
  beforeLoad: () => {
    if (typeof window !== "undefined" && getSession()) throw redirect({ to: "/" });
  },
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!name.trim() || !email.trim() || !password) return setErr("Please fill all fields");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("Please enter a valid email");
    if (password.length < 6) return setErr("Password must be at least 6 characters");
    const r = signup(name, email, password);
    if (!r.ok) return setErr(r.error || "Signup failed");
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="hidden md:flex relative items-end p-12 bg-gradient-to-br from-primary via-red-600 to-orange-500 text-white">
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-2xl font-bold mb-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <UtensilsCrossed className="h-6 w-6" />
            </span>
            SmartFood
          </div>
          <h1 className="text-4xl font-bold leading-tight">Join the smartest food platform in India.</h1>
          <p className="mt-4 text-white/85 max-w-md">Personalized recommendations, accurate delivery predictions, and the food you love.</p>
        </div>
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80')] bg-cover bg-center" />
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <form onSubmit={submit} className="w-full max-w-md">
          <h2 className="text-3xl font-bold tracking-tight">Create your account</h2>
          <p className="text-muted-foreground mt-2">Start ordering in seconds.</p>

          <div className="mt-8 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Full name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-4 rounded-lg border border-input bg-background outline-none focus:border-primary transition" placeholder="Aarav Sharma" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full h-11 px-4 rounded-lg border border-input bg-background outline-none focus:border-primary transition" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full h-11 px-4 rounded-lg border border-input bg-background outline-none focus:border-primary transition" placeholder="At least 6 characters" />
            </div>

            {err && <p className="text-sm text-destructive">{err}</p>}

            <button className="w-full h-11 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition shadow-sm">
              Create account
            </button>

            <p className="text-sm text-center text-muted-foreground">
              Already registered? <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
