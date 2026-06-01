"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Bezig met inloggen...");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(error ? error.message : "Je bent ingelogd.");
  }

  async function handleSignUp() {
    setMessage("Account wordt aangemaakt...");
    const { error } = await supabase.auth.signUp({ email, password });
    setMessage(error ? error.message : "Check je mailbox om je account te bevestigen.");
  }

  return (
    <main className="auth-shell">
      <form className="auth-card" onSubmit={handleSignIn}>
        <p className="eyebrow">Login</p>
        <h1>Log in op je gymapp</h1>
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Wachtwoord
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        <button className="primary-button" type="submit">Inloggen</button>
        <button className="secondary-button" type="button" onClick={handleSignUp}>Nieuw account</button>
        {message && <p className="form-message">{message}</p>}
      </form>
    </main>
  );
}
