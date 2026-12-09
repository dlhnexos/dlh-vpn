
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Globe,
  Zap,
  LockKeyhole,
  ChevronDown,
  Activity,
  Crown,
  LogOut
} from "lucide-react";
import { apiRequest } from "@/lib/api";

type User = {
  id: number;
  email: string;
  full_name: string | null;
  plan: string;
};

export default function Home() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [server, setServer] = useState("Singapore");
  const [showServers, setShowServers] = useState(false);
  const [error, setError] = useState("");

  const servers = [
    "Singapore",
    "Japan",
    "Germany",
    "United States",
    "United Kingdom"
  ];

  useEffect(() => {
    let active = true;

    apiRequest("/api/v1/auth/me")
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) router.replace("/login");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [router]);

  async function logout() {
    try {
      await apiRequest("/api/v1/auth/logout", {
        method: "POST"
      });
      router.replace("/login");
    } catch {
      setError("Logout failed. Please try again.");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] text-white flex items-center justify-center">
        <p className="text-gray-400">Loading DLH VPN...</p>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-wider">
              DLH VPN
            </h1>
            <p className="text-xs text-gray-500">
              SECURE NETWORK
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">
            {user.plan.toUpperCase()}
          </span>
          <button
            onClick={logout}
            className="border border-white/20 rounded-full px-3 py-2 text-xs flex items-center gap-2"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-5 py-10">
        <div className="text-center mb-10">
          <p className="text-gray-500 text-sm tracking-widest">
            PRIVATE NETWORK
          </p>
          <h2 className="text-3xl font-bold mt-3">
            Your privacy matters.
          </h2>
          <p className="text-gray-500 text-sm mt-3">
            Welcome, {user.full_name || user.email}
          </p>
        </div>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <section className="vpn-card p-7 text-center">
          <div className="w-24 h-24 mx-auto rounded-full border border-white/20 flex items-center justify-center">
            <LockKeyhole size={38} />
          </div>

          <h3 className="text-xl font-semibold mt-6">
            VPN Not Connected
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            No active VPN tunnel detected.
          </p>

          <div className="mt-7 rounded-xl bg-white/5 border border-white/10 p-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Connection</span>
              <span className="text-yellow-400">Not configured</span>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-5">
            A compatible VPN server and client are required.
          </p>
        </section>

        <section className="vpn-card p-5 mt-5">
          <div className="flex items-center gap-3 mb-4">
            <Globe size={20} />
            <h3 className="font-semibold">Server Location</h3>
          </div>

          <button
            onClick={() => setShowServers(!showServers)}
            className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl"
          >
            <span>{server}</span>
            <ChevronDown size={18} />
          </button>

          {showServers && (
            <div className="mt-2 border border-white/10 rounded-xl overflow-hidden">
              {servers.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setServer(item);
                    setShowServers(false);
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-white/10 text-sm"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <p className="text-xs text-gray-500 mt-3">
            Displayed locations are illustrative, not active VPN servers.
          </p>
        </section>

        <section className="grid grid-cols-2 gap-4 mt-5">
          <div className="vpn-card p-5">
            <Activity size={20} />
            <p className="text-xs text-gray-500 mt-4">Network Status</p>
            <p className="font-semibold mt-1">Inactive</p>
          </div>

          <div className="vpn-card p-5">
            <Zap size={20} />
            <p className="text-xs text-gray-500 mt-4">VPN Protocol</p>
            <p className="font-semibold mt-1">WireGuard</p>
          </div>
        </section>

        <footer className="text-center text-xs text-gray-600 mt-12">
          DLH VPN © 2026 · Secure. Simple. Global.
        </footer>
      </div>
    </main>
  );
}
