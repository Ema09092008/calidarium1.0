/* Cookie policy (/cookie), con il pulsante di revoca del consenso alla mappa. */
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/restaurant";
import { titolare as t, aggiornamento } from "@/lib/legal";
import { setMapConsent } from "@/lib/consent";

export const Route = createFileRoute("/cookie")({
  head: () =>
    pageHead("Cookie policy | Calidarium", "Cookie e strumenti di tracciamento usati dal sito."),
  component: Cookie,
});

function Cookie() {
  const [revocato, setRevocato] = useState(false);
  return (
    <main className="wrap page-content legal">
      <h1>Cookie policy</h1>
      <p>
        Titolare: {t.ragioneSociale}. Aggiornata al {aggiornamento}.
      </p>
      <h2>Cosa usa questo sito</h2>
      <p>
        Non usiamo cookie di profilazione, pubblicitari o di statistica. I font sono ospitati sul
        sito stesso. Per questo non compare un banner all’ingresso.
      </p>
      <h2>Memoria tecnica</h2>
      <p>
        Se scegli di vedere la mappa, salviamo nel browser la voce “calidarium-mappa” (localStorage)
        per ricordare la scelta per circa 6 mesi.
      </p>
      <h2>Google Maps (terza parte)</h2>
      <p>
        La mappa viene caricata solo dopo il tuo clic. Da quel momento Google può installare cookie
        e ricevere dati come l’indirizzo IP. Dettagli nell’
        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
          informativa di Google
        </a>
        .
      </p>
      <h2>Gestire le scelte</h2>
      <p>Puoi revocare il consenso qui e cancellare i cookie dalle impostazioni del browser.</p>
      <p>
        <button
          className="button"
          onClick={() => {
            setMapConsent(false);
            setRevocato(true);
          }}
        >
          Revoca il consenso alla mappa
        </button>
      </p>
      <p role="status">{revocato ? "Consenso revocato." : ""}</p>
      <p>
        <Link to="/privacy">Leggi l’informativa privacy</Link>
      </p>
    </main>
  );
}
