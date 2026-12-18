"use client";
import { useState } from "react";

type State = { kind: "idle" | "sending" | "ok" | "err"; msg?: string };

export default function SelectieForm({ categories }: { categories: string[] }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/selectiedagen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Versturen is niet gelukt.");
      form.reset();
      setState({ kind: "ok", msg: "Aanmelding ontvangen! Je hoort van ons zodra de data en tijden van de selectiedagen vastliggen." });
    } catch (err) {
      setState({ kind: "err", msg: err instanceof Error ? err.message : "Versturen is niet gelukt." });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <fieldset className="form-set">
        <legend>Speler</legend>
        <div className="form-row">
          <div className="field"><label htmlFor="sd-voornaam">Voornaam *</label><input id="sd-voornaam" name="voornaam" required autoComplete="off" /></div>
          <div className="field"><label htmlFor="sd-achternaam">Achternaam *</label><input id="sd-achternaam" name="achternaam" required autoComplete="off" /></div>
        </div>
        <div className="form-row">
          <div className="field"><label htmlFor="sd-geb">Geboortedatum *</label><input id="sd-geb" name="geboortedatum" type="date" required /></div>
          <div className="field">
            <label htmlFor="sd-cat">Leeftijdscategorie *</label>
            <select id="sd-cat" name="categorie" required defaultValue="">
              <option value="" disabled>Kies</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="field"><label htmlFor="sd-club">Huidige club</label><input id="sd-club" name="club" placeholder="Of: nog geen club" /></div>
          <div className="field"><label htmlFor="sd-pos">Voorkeurspositie</label><input id="sd-pos" name="positie" placeholder="Bijv. middenveld, keeper" /></div>
        </div>
      </fieldset>

      <fieldset className="form-set">
        <legend>Ouder / verzorger</legend>
        <div className="field"><label htmlFor="sd-ouder">Naam *</label><input id="sd-ouder" name="ouder" required autoComplete="name" /></div>
        <div className="form-row">
          <div className="field"><label htmlFor="sd-mail">E-mailadres *</label><input id="sd-mail" name="email" type="email" required autoComplete="email" /></div>
          <div className="field"><label htmlFor="sd-tel">Telefoonnummer *</label><input id="sd-tel" name="telefoon" type="tel" required autoComplete="tel" /></div>
        </div>
        <div className="field"><label htmlFor="sd-opm">Opmerking (optioneel)</label><textarea id="sd-opm" name="opmerking" /></div>
      </fieldset>

      <label className="check">
        <input type="checkbox" name="toestemming" required />
        <span>Ik geef toestemming dat DSK Fitstarz deze gegevens gebruikt voor de selectiedagen en om contact op te nemen.</span>
      </label>

      <button className="btn" type="submit" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Bezig met versturen…" : "Aanmelden voor de selectiedagen"}
      </button>
      <div aria-live="polite">
        {(state.kind === "ok" || state.kind === "err") && <p className={`form-msg ${state.kind}`}>{state.msg}</p>}
      </div>
    </form>
  );
}
