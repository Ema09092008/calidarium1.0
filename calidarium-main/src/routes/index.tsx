/* Home (indirizzo /). */
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Phone,
  Flame,
  Leaf,
  Users,
  Star,
  MapPin,
  Utensils,
  Pizza,
} from "lucide-react";
import { AboutContent, BookingBanner, OpenStatus } from "@/components/site";
import { pageHead, phone, restaurantSchema } from "@/lib/restaurant";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Calidarium | Pizzeria Ristorante a Caldiero (VR)",
      "Pizza cotta a legna e cucina italiana a Caldiero. Consulta il menu e chiama 389 062 9051 per prenotare un tavolo o ordinare da asporto.",
    ),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(restaurantSchema) }],
  }),
  component: Home,
});
// Contenuto della Home, dall'alto verso il basso.
function Home() {
  return (
    <main>
      {/* Apertura: titolo, pulsanti, stato apertura, voto e immagine. */}
      <section className="hero">
        <div className="hero-copy">
          <div className="location-label">
            <span /> CALDIERO, VERONA
          </div>
          <h1>
            Il gusto di
            <br />
            stare <em>insieme.</em>
          </h1>
          <p className="hero-subtitle">Pizza cotta a legna e cucina a Caldiero</p>
          <p className="hero-description">
            Ingredienti freschi, un forno acceso e la voglia di accoglierti. A tavola con noi, come
            in famiglia.
          </p>
          <div className="hero-actions">
            <a href={phone} className="button">
              <Phone size={17} />
              Chiama per prenotare
            </a>
            <Link to="/menu" className="button outline">
              Guarda il menu <ArrowUpRight size={17} />
            </Link>
          </div>
          <OpenStatus />
          <div className="hero-rating">
            <span className="stars">★★★★★</span>
            <strong>4,4</strong>
            <span>su Google · 927 recensioni</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="arch-photo">
            <img
              src="/calidarium-pizza.svg"
              width={1122}
              height={1402}
              fetchPriority="high"
              alt="Illustrazione di una pizza margherita"
            />
          </div>
          <div className="oven-stamp">
            <Flame size={24} />
            <span>
              COTTA A<br />
              <strong>legna</strong>
            </span>
          </div>
          <span className="photo-caption">Una promessa di gusto. Illustrazione.</span>
        </div>
        <a className="discover" href="#benvenuti">
          SCOPRI CALIDARIUM <ArrowDown size={15} />
        </a>
      </section>
      {/* Striscia con i quattro punti di forza. */}
      <div className="qualities">
        <span>
          <Flame />
          Forno a legna
        </span>
        <span>
          <Leaf />
          Ingredienti freschi
        </span>
        <span>
          <Users />
          Per famiglie e amici
        </span>
        <span>
          <Utensils />
          Anche da asporto
        </span>
      </div>
      <section id="benvenuti" className="section wrap">
        <AboutContent />
      </section>
      {/* Le tre schede che portano alle sezioni del menu. */}
      <section className="menu-preview section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">COSA TI VA OGGI?</span>
              <h2>
                A ognuno, il suo <em>gusto.</em>
              </h2>
            </div>
            <Link to="/menu" className="text-link">
              Esplora il menu <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="preview-grid">
            {[
              {
                icon: Pizza,
                title: "Le nostre pizze",
                description: "Impasto leggero e croccante, il profumo del forno a legna.",
                tab: "Pizze",
                detail: "Dalle classiche alle speciali",
              },
              {
                icon: Utensils,
                title: "La nostra cucina",
                description: "Tradizione italiana, sapori mediterranei, carne e pesce.",
                tab: "Cucina",
                detail: "Il piacere di un buon piatto",
              },
              {
                icon: Leaf,
                title: "Per tutti i gusti",
                description: "Insalatone, menu bimbi e un dolce per finire in bellezza.",
                tab: "Insalatone",
                detail: "A tavola, nessuno escluso",
              },
            ].map((c) => (
              <Link key={c.title} to="/menu" search={{ tab: c.tab }} className="preview-card">
                <c.icon size={32} strokeWidth={1.3} />
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <span>
                  {c.detail}
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
          </div>
          <p className="menu-note">
            Prezzi e disponibilità da confermare con il locale. Per allergeni chiedere al personale.
          </p>
        </div>
      </section>
      {/* Richiamo alle recensioni. */}
      <section className="review-strip wrap">
        <Star size={36} strokeWidth={1.2} />
        <div>
          <span className="eyebrow">LA VOSTRA FIDUCIA, OGNI GIORNO</span>
          <h2>La bella compagnia si riconosce.</h2>
          <p>4,4 su 5 · 927 recensioni su Google</p>
        </div>
        <Link to="/recensioni" className="text-link">
          Leggi le recensioni <ArrowUpRight size={17} />
        </Link>
      </section>
      {/* Indirizzo con link ai contatti. */}
      <div className="visit-note wrap">
        <MapPin size={19} />
        <span>Ci trovi in Via Alberone, 2 a Caldiero (VR).</span>
        <Link to="/contatti">
          Vieni a trovarci <ArrowUpRight size={15} />
        </Link>
      </div>
      <BookingBanner />
    </main>
  );
}
