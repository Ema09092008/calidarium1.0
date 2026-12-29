/* Pezzi riutilizzati in più pagine: testata, fondo pagina, stato apertura, orari e riquadri. */
import { titolare } from "@/lib/legal";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
  Utensils,
  Menu as MenuIcon,
  X,
  Flame,
} from "lucide-react";
import { phone, directions, openingStatus } from "@/lib/restaurant";
// Voci del menu di navigazione: aggiungi o togli qui una pagina.
const links = [
  { to: "/", label: "Home" },
  { to: "/chi-siamo", label: "Chi siamo" },
  { to: "/menu", label: "Menu" },
  { to: "/recensioni", label: "Recensioni" },
  { to: "/contatti", label: "Contatti" },
] as const;
// Testata con logo, menu e pulsante di prenotazione. "expanded" apre il menu su smartphone.
export function Header() {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <div className="topline">
        <span>Un posto a tavola, un momento da condividere.</span>
        <a href={phone}>
          <Phone size={12} /> 389 062 9051
        </a>
      </div>
      <header className="site-header">
        <Link to="/" className="wordmark" aria-label="Calidarium, home">
          Calidarium<span>PIZZERIA · RISTORANTE</span>
        </Link>
        <nav
          aria-label="Navigazione principale"
          className={expanded ? "desktop-nav expanded" : "desktop-nav"}
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "active" }}
              activeOptions={{ exact: true }}
              onClick={() => setExpanded(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a className="button header-call" href={phone}>
          <Phone size={15} /> Prenota un tavolo
        </a>
        <button
          className="mobile-toggle"
          aria-label={expanded ? "Chiudi navigazione" : "Apri navigazione"}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <MenuIcon />}
        </button>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <>
      {/* Fondo pagina: indirizzo, telefono e link legali. */}
      <footer>
        <div className="footer-inner">
          <div className="wordmark">
            Calidarium<span>PIZZERIA · RISTORANTE</span>
          </div>
          <p>
            Via Alberone, 2 · Caldiero (VR)
            <br />
            Buona cucina. Bella compagnia.
          </p>
          <a href={phone}>
            389 062 9051 <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="footer-legal">
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/cookie">Cookie policy</Link>
          <span>
            {titolare.ragioneSociale} · P.IVA {titolare.piva}
          </span>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Calidarium · Il gusto di stare insieme.
        </div>
      </footer>
      {/* Barra rapida visibile su smartphone: Chiama, Menu, Indicazioni. */}
      <nav className="mobile-bar" aria-label="Azioni rapide">
        <a href={phone}>
          <Phone size={20} />
          Chiama
        </a>
        <Link to="/menu">
          <Utensils size={20} />
          Menu
        </Link>
        <a href={directions} target="_blank" rel="noreferrer">
          <MapPin size={20} />
          Indicazioni
        </a>
      </nav>
    </>
  );
}
// "Aperto ora / Chiuso ora", ricalcolato ogni 60 secondi.
export function OpenStatus() {
  const [status, setStatus] = useState<ReturnType<typeof openingStatus> | null>(null);
  useEffect(() => {
    const update = () => setStatus(openingStatus(new Date()));
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="open-status" data-testid="opening-status">
      <span className={status?.open ? "status-dot open" : "status-dot"} />
      {status
        ? status.holiday
          ? "Festività: chiama per conferma"
          : status.open
            ? "Aperto ora"
            : "Chiuso ora"
        : "Orari in aggiornamento"}
      <span className="status-detail">{status?.holiday ? "" : "· Consulta gli orari"}</span>
    </span>
  );
}
// Titolo standard in cima alle pagine.
export function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </div>
  );
}
// Riquadro rosso che invita a telefonare.
export function BookingBanner() {
  return (
    <section className="booking-banner">
      <div>
        <span className="eyebrow">TI ASPETTIAMO A CALDIERO</span>
        <h2>Il tuo prossimo momento di gusto.</h2>
        <p>Per un tavolo o per l’asporto, basta una telefonata.</p>
      </div>
      <a className="button cream" href={phone}>
        <Phone size={18} /> Chiama per prenotare <ArrowUpRight size={18} />
      </a>
    </section>
  );
}
// Testo di presentazione, usato in Home e Chi siamo.
export function AboutContent() {
  return (
    <div className="about-content">
      <div className="arch-drawing">
        <Flame size={55} strokeWidth={1} />
        <span>
          Il calore di casa.
          <br />
          Il gusto della tradizione.
        </span>
      </div>
      <div>
        <span className="eyebrow">BENVENUTI AL CALIDARIUM</span>
        <h2>
          Qui si sta bene,
          <br />
          <em>insieme.</em>
        </h2>
        <p>
          Una pizza fragrante, un tavolo di amici, il piacere delle cose semplici. A Caldiero,
          Calidarium è il posto dove sentirsi a casa.
        </p>
        <p>
          Spazi ampi per famiglie e gruppi, una terrazza esterna e un servizio cordiale e veloce. Il
          nostro nome richiama il calore delle antiche terme romane: la stessa accoglienza che
          ritrovi a tavola.
        </p>
        <Link to="/chi-siamo" className="text-link">
          La nostra storia <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}
// Orari mostrati a schermo. Se li cambi, aggiorna anche restaurant.ts.
export function Hours() {
  return (
    <div className="hours">
      <div>
        <span>Lunedì</span>
        <strong>Chiuso</strong>
      </div>
      <div>
        <span>Martedì – venerdì</span>
        <strong>
          12:00 – 14:00
          <br />
          18:30 – 23:30
        </strong>
      </div>
      <div>
        <span>Sabato – domenica</span>
        <strong>18:30 – 23:30</strong>
      </div>
      <p>
        <Clock3 size={16} /> San Silvestro, Capodanno e festivi: chiama per conferma.
      </p>
    </div>
  );
}
