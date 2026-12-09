
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import { ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    apiRequest("/api/v1/auth/me")
      .then(() => {
        if (active) router.replace("/");
      })
      .catch(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "register") {
        await apiRequest("/api/v1/auth/register", {
          method: "POST",
          body: JSON.stringify({
            email,
            full_name: name,
            password
          })
        });

        setMessage("Account created. You can now sign in.");
        setMode("login");
        setPassword("");
      } else {
        await apiRequest("/api/v1/auth/login", {
          method: "POST",
          body: JSON.stringify({ email, password })
        });

        router.replace("/");
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <main className="min-h-screen bg-[#080808] text-white flex items-center justify-center">
        <p className="text-gray-400">Checking session...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] text-white flex items-center justify-center p-5">
      <section className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="mx-auto w-16 h-16 bg-white text-black rounded-2xl flex items-center justify-center">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-3xl font-bold mt-5 tracking-wider">
            DLH VPN
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Secure. Simple. Global.
          </p>
        </div>

        <div className="bg-[#111] border border-white/10 rounded-2xl p-7">
          <div className="grid grid-cols-2 bg-black rounded-xl p-1 mb-7">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setMessage("");
              }}
              className={`p-3 rounded-lg text-sm ${
                mode === "login"
                  ? "bg-white text-black"
                  : "text-gray-400"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("register");
                setMessage("");
              }}
              className={`p-3 rounded-lg text-sm ${
                mode === "register"
                  ? "bg-white text-black"
                  : "text-gray-400"
              }`}
            >
              Register
            </button>
          </div>

          <h2 className="text-2xl font-bold mb-2">
            {mode === "login"
              ? "Welcome back"
              : "Create account"}
          </h2>

          <p className="text-gray-500 text-sm mb-7">
            {mode === "login"
              ? "Sign in to your DLH VPN account."
              : "Join the DLH VPN network."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={150}
                required
                className="w-full bg-black border border-white/10 rounded-xl p-4 outline-none focus:border-white/50"
              />
            )}

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-black border border-white/10 rounded-xl p-4 outline-none focus:border-white/50"
            />

            <input
              type="password"
              placeholder="Password (minimum 12 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={mode === "register" ? 12 : 1}
              maxLength={128}
              required
              className="w-full bg-black border border-white/10 rounded-xl p-4 outline-none focus:border-white/50"
            />

            {message && (
              <p role="status" className="text-sm text-gray-300">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black rounded-xl p-4 font-bold disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>

          <p className="text-center text-xs text-gray-600 mt-7">
            DLH VPN © 2026
          </p>
        </div>
      </section>
    </main>
  );
}

