
"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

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
      } else {
        const result = await apiRequest("/api/v1/auth/login", {
          method: "POST",
          body: JSON.stringify({ email, password })
        });

        setUser(result.user);
        setMessage("Login successful.");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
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

        {user ? (
          <div className="bg-[#111] border border-white/10 rounded-2xl p-7 text-center">
            <ShieldCheck size={35} className="mx-auto mb-4" />
            <h2 className="text-xl font-bold">Welcome</h2>
            <p className="text-gray-400 mt-3">{user.email}</p>
            <p className="text-sm text-gray-500 mt-2">
              Plan: {user.plan}
            </p>
            <button
              onClick={() => window.location.href = "/"}
              className="w-full bg-white text-black rounded-xl p-4 mt-7 font-bold"
            >
              Open Dashboard
            </button>
          </div>
        ) : (
          <div className="bg-[#111] border border-white/10 rounded-2xl p-7">

            <div className="grid grid-cols-2 bg-black rounded-xl p-1 mb-7">
              <button
                onClick={() => {
                  setMode("login");
                  setMessage("");
                }}
                className={`p-3 rounded-lg text-sm ${
                  mode === "login" ? "bg-white text-black" : "text-gray-400"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => {
                  setMode("register");
                  setMessage("");
                }}
                className={`p-3 rounded-lg text-sm ${
                  mode === "register" ? "bg-white text-black" : "text-gray-400"
                }`}
              >
                Register
              </button>
            </div>

            <h2 className="text-2xl font-bold mb-2">
              {mode === "login" ? "Welcome back" : "Create account"}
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
        )}
      </section>
    </main>
  );
}
