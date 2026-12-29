/* Informativa privacy (/privacy). Falla verificare a un consulente. */
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/restaurant";
import { titolare as t, aggiornamento } from "@/lib/legal";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead("Privacy policy | Calidarium", "Informativa sul trattamento dei dati personali."),
  component: Privacy,
});

function Privacy() {
  return (
    <main className="wrap page-content legal">
      <h1>Informativa privacy</h1>
      <p>Art. 13 del Regolamento (UE) 2016/679 (GDPR). Aggiornata al {aggiornamento}.</p>
      <h2>Titolare del trattamento</h2>
      <p>
        {t.ragioneSociale}, {t.sede}, P.IVA {t.piva}. Contatti: {t.email}, 389 062 9051.
      </p>
      <h2>Quali dati trattiamo</h2>
      <p>
        Dati tecnici di navigazione (indirizzo IP, data e ora, pagine richieste, tipo di browser),
        necessari al funzionamento e alla sicurezza del sito. Se telefoni per prenotare o ordinare:
        nome, recapito e dettagli della richiesta. Il sito non ha moduli di raccolta dati,
        newsletter o strumenti di profilazione.
      </p>
      <p>
        Allergie o intolleranze che scegli di comunicarci sono dati sulla salute: li usiamo solo per
        gestire la tua richiesta, con il tuo consenso esplicito (art. 9.2.a).
      </p>
      <h2>Finalità e basi giuridiche</h2>
      <p>
        Gestione di prenotazioni e ordini: esecuzione di misure richieste da te (art. 6.1.b).
        Sicurezza del sito: legittimo interesse (art. 6.1.f). Adempimenti fiscali e di legge:
        obbligo legale (art. 6.1.c). Mappa di Google: consenso (art. 6.1.a).
      </p>
      <p>I dati per prenotare sono necessari: senza, non possiamo registrare la richiesta.</p>
      <h2>Conservazione</h2>
      <p>
        Dati di prenotazione: per il tempo necessario a gestirla e non oltre 30 giorni dalla data.
        Documenti fiscali: 10 anni. Dati tecnici: secondo i tempi del fornitore di hosting, salvo
        esigenze di accertamento di illeciti.
      </p>
      <h2>Destinatari e trasferimenti</h2>
      <p>
        Personale autorizzato, fornitori che operano per nostro conto (hosting: {t.hosting};
        consulente fiscale) e autorità quando previsto dalla legge. Se attivi la mappa, Google
        Ireland Ltd tratta i dati come titolare autonomo e può trasferirli negli Stati Uniti,
        nell’ambito dell’EU-US Data Privacy Framework o con clausole contrattuali standard.
      </p>
      <p>I link a Facebook e Google Maps portano a siti con proprie informative.</p>
      <h2>I tuoi diritti</h2>
      <p>
        Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opporti al
        trattamento (artt. 15–22), e revocare il consenso in ogni momento, scrivendo a {t.email}.
        Puoi presentare reclamo al{" "}
        <a href="https://www.garanteprivacy.it" target="_blank" rel="noreferrer">
          Garante per la protezione dei dati personali
        </a>
        .
      </p>
      <p>
        <Link to="/cookie">Leggi la cookie policy</Link>
      </p>
    </main>
  );
}
