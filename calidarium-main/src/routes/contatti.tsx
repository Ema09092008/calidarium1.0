/* Pagina Contatti (/contatti): indirizzo, orari, telefono e mappa. */
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { hasMapConsent, setMapConsent } from "@/lib/consent";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, ArrowUpRight, Facebook, Accessibility, Info } from "lucide-react";
import { pageHead, phone, directions, facebook } from "@/lib/restaurant";
import { SectionTitle, Hours, OpenStatus } from "@/components/site";
export const Route = createFileRoute("/contatti")({
  head: () =>
    pageHead(
      "Contatti e orari | Calidarium, Caldiero",
      "Calidarium, Via Alberone 2, Caldiero (VR). Telefono 389 062 9051. Scopri orari, indicazioni e prenota con una telefonata.",
    ),
  component: Contacts,
});
function Contacts() {
  // Chiave Google Maps (variabile d'ambiente) e stato del consenso.
  const key = import.meta.env["VITE_GOOGLE_MAPS_BROWSER_KEY"];
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(hasMapConsent()), []);
  return (
    <main className="wrap page-content">
      <SectionTitle
        eyebrow="CI VEDIAMO A TAVOLA"
        title="Vieni a trovarci."
        text="Siamo a Caldiero, a pochi passi dalla tua prossima serata in compagnia."
      />
      {/* Due colonne: recapiti a sinistra, orari a destra. */}
      <div className="contact-grid">
        <div>
          <h2>Calidarium</h2>
          <p className="contact-address">
            <MapPin size={20} />
            Via Alberone, 2<br />
            37042 Caldiero (VR)
          </p>
          <p className="plus-code">Plus Code: C55P+X9</p>
          <p className="plus-code">
            Pizza, cucina italiana e mediterranea, pesce e opzioni vegetariane.
            <br />
            10–20 € a persona · Consumazione sul posto e asporto.
          </p>
          <div className="contact-actions">
            <a className="button" href={phone}>
              <Phone size={17} />
              389 062 9051
            </a>
            <a className="button outline" href={directions} target="_blank" rel="noreferrer">
              Indicazioni <ArrowUpRight size={17} />
            </a>
          </div>
          <p>
            <Accessibility size={18} /> Ingresso accessibile in sedia a rotelle
          </p>
          <a className="text-link" href={facebook} target="_blank" rel="noreferrer">
            <Facebook size={17} /> Seguici su Facebook <ArrowUpRight size={16} />
          </a>
          <div className="booking-note">
            <Info size={20} />
            <span>
              Ti consigliamo di prenotare il sabato e la domenica e nella fascia delle 20:00.
              Chiamaci anche per ordinare l’asporto.
            </span>
          </div>
        </div>
        <div className="contact-hours">
          <h2>I nostri orari</h2>
          <OpenStatus />
          <Hours />
        </div>
      </div>
      {/* La mappa appare solo con chiave e consenso; altrimenti si vede il riquadro alternativo. */}
      <div className="map-container">
        {key && ok ? (
          <iframe
            title="Mappa Google: Calidarium a Caldiero"
            src={`https://www.google.com/maps/embed/v1/place?key=${key}&q=45.41017,11.18585&language=it&zoom=15`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="map-unavailable">
            <MapPin size={30} />
            <p>Via Alberone, 2 · Caldiero (VR)</p>
            {key && (
              <>
                <button
                  className="button"
                  onClick={() => {
                    setMapConsent(true);
                    setOk(true);
                  }}
                >
                  Mostra la mappa
                </button>
                <small>
                  Caricando la mappa, Google riceve il tuo indirizzo IP e può usare cookie.{" "}
                  <Link to="/cookie">Cookie policy</Link>
                </small>
              </>
            )}
            <a className="button outline" href={directions} target="_blank" rel="noreferrer">
              Apri Google Maps
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
