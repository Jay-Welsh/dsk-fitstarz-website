"use client";
import { useState } from "react";

type State = { kind: "idle" | "sending" | "ok" | "err"; msg?: string };

export default function SignupForm({ helpOptions }: { helpOptions: string[] }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/aanmelden", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Versturen is niet gelukt.");
      form.reset();
      setState({ kind: "ok", msg: "Bedankt! We nemen zo snel mogelijk contact met je op." });
    } catch (err) {
      setState({ kind: "err", msg: err instanceof Error ? err.message : "Versturen is niet gelukt." });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        <div className="field"><label htmlFor="voornaam">Voornaam *</label><input id="voornaam" name="voornaam" required autoComplete="given-name" /></div>
        <div className="field"><label htmlFor="achternaam">Achternaam *</label><input id="achternaam" name="achternaam" required autoComplete="family-name" /></div>
      </div>
      <div className="field"><label htmlFor="geboortedatum">Geboortedatum *</label><input id="geboortedatum" name="geboortedatum" type="date" required /></div>
      <div className="field"><label htmlFor="adres">Adres *</label><input id="adres" name="adres" required autoComplete="street-address" /></div>
      <div className="form-row">
        <div className="field"><label htmlFor="email">E-mailadres *</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="telefoon">Telefoonnummer *</label><input id="telefoon" name="telefoon" type="tel" required autoComplete="tel" /></div>
      </div>
      <div className="field">
        <label htmlFor="helpen">Op wat voor manier kun jij DSK helpen? *</label>
        <select id="helpen" name="helpen" required defaultValue="">
          <option value="" disabled>Maak een keuze</option>
          {helpOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <button className="btn" type="submit" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Bezig met versturen…" : "Aanmelding versturen"}
      </button>
      <div aria-live="polite">
        {(state.kind === "ok" || state.kind === "err") && <p className={`form-msg ${state.kind}`}>{state.msg}</p>}
      </div>
    </form>
  );
}
