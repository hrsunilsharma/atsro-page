
"use client";

import { useEffect, useState } from "react";

const input =
  "w-full rounded-xl border border-amber-400/20 bg-[#150b20] px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-amber-400";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [authed, setAuthed] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const loadSettings = async () => {
    const res = await fetch("/api/settings");
    if (!res.ok) throw new Error("Settings load nahi hui");
    const data = await res.json();
    setName(data.site_name || "");
    setPhone(data.phone || "");
  };

  useEffect(() => {
    const saved = sessionStorage.getItem("admin-key");

    if (saved) {
      fetch("/api/settings", {
        method: "POST",
        headers: { "x-admin-key": saved },
      }).then(async (res) => {
        if (res.ok) {
          setKey(saved);
          setAuthed(true);
          await loadSettings();
        } else {
          sessionStorage.removeItem("admin-key");
        }
      }).catch(() => {
        sessionStorage.removeItem("admin-key");
      });
    }
  }, []);

  const login = async () => {
    setMsg("Checking...");

    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "x-admin-key": key },
      });

      if (!res.ok) {
        setMsg("Galat password");
        return;
      }

      sessionStorage.setItem("admin-key", key);
      await loadSettings();
      setAuthed(true);
      setMsg("");
    } catch {
      setMsg("Server error. Dobara try karein.");
    }
  };

  const save = async () => {
    if (!name.trim() || !phone.trim()) {
      setMsg("Name aur Number dono bharein");
      return;
    }

    setBusy(true);
    setMsg("Saving...");

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": key,
        },
        body: JSON.stringify({
          site_name: name.trim(),
          phone: phone.trim(),
        }),
      });

      const data = await res.json();
      setMsg(res.ok ? "Settings successfully save ho gayi!" : data.error || "Save nahi hua");
    } catch {
      setMsg("Server error. Dobara try karein.");
    }

    setBusy(false);
  };

  const logout = () => {
    sessionStorage.removeItem("admin-key");
    setKey("");
    setAuthed(false);
    setMsg("");
  };

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0614] px-5 text-white">
        <div className="w-full max-w-sm rounded-3xl border border-amber-400/30 bg-[#21132e] p-8">
          <h1 className="text-center text-2xl font-bold text-amber-300">
            ॐ Admin Login
          </h1>
          <input
            className={`${input} mt-6`}
            type="password"
            placeholder="Admin Password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
          />
          <button
            onClick={login}
            className="mt-4 w-full rounded-full bg-amber-400 py-3 font-bold text-black"
          >
            Login
          </button>
          {msg && <p className="mt-4 text-center text-sm text-amber-200">{msg}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0614] px-5 py-10 text-white">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-amber-300">Admin Panel</h1>
          <button
            onClick={logout}
            className="rounded-full border border-red-400/50 px-4 py-2 text-sm text-red-300"
          >
            Logout
          </button>
        </div>

        <div className="mt-8 rounded-3xl border border-amber-400/30 bg-[#21132e] p-6">
          <h2 className="mb-6 text-xl font-bold">Website Settings</h2>

          <label className="mb-2 block text-sm text-gray-300">
            Website / Astrologer Name
          </label>
          <input
            className={input}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="mb-2 mt-5 block text-sm text-gray-300">
            Mobile / WhatsApp Number
          </label>
          <input
            className={input}
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button
            onClick={save}
            disabled={busy}
            className="mt-7 w-full rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 py-3 font-bold text-black disabled:opacity-50"
          >
            {busy ? "Please wait..." : "Save Changes"}
          </button>

          {msg && <p className="mt-4 text-center text-sm text-amber-200">{msg}</p>}
        </div>
      </div>
    </main>
  );
}
