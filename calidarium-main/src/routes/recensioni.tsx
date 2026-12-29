/* Pagina Recensioni (/recensioni). Voto e numeri sono scritti a mano: aggiornali qui e in index.tsx. */
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Heart, Users, Utensils } from "lucide-react";
import { pageHead, googleReviews } from "@/lib/restaurant";
import { SectionTitle, BookingBanner } from "@/components/site";
export const Route = createFileRoute("/recensioni")({
  head: () =>
    pageHead(
      "Recensioni | Calidarium, Caldiero",
      "Calidarium: 4,4 su 5 su 927 recensioni Google. Scopri la distribuzione delle valutazioni e leggi le recensioni su Google Maps.",
    ),
  component: Reviews,
});
function Reviews() {
  return (
    <main>
      <div className="wrap page-content">
        <SectionTitle
          eyebrow="LE VOSTRE OPINIONI"
          title="La vostra fiducia ci scalda."
          text="Grazie a chi sceglie di condividere un momento con noi."
        />
        <div className="reviews-panel">
          <div className="rating-number">
            <strong>
              4,4<span>/5</span>
            </strong>
            <span className="stars">★★★★★</span>
            <p>927 recensioni su Google</p>
            <a className="button" href={googleReviews} target="_blank" rel="noreferrer">
              Recensioni su Google Maps <ArrowUpRight size={17} />
            </a>
          </div>
          {/* Barre delle stelle: "count" è il numero di recensioni per voto. */}
          <div className="rating-bars">
            {[
              { stars: 5, count: 579 },
              { stars: 4, count: 238 },
              { stars: 3, count: 72 },
              { stars: 2, count: 15 },
              { stars: 1, count: 23 },
            ].map((r) => (
              <div key={r.stars}>
                <span>{r.stars} ★</span>
                <div className="bar-track">
                  <div style={{ width: `${(r.count / 927) * 100}%` }} />
                </div>
                <span>{r.count}</span>
              </div>
            ))}
          </div>
        </div>
        <h2 className="themes-title">Quello che apprezzate di più</h2>
        <div className="values-grid three">
          {[
            { icon: Heart, title: "Cordialità", text: "L’accoglienza e il servizio." },
            { icon: Users, title: "Ambiente", text: "Il piacere di sentirsi a proprio agio." },
            { icon: Utensils, title: "Cucina", text: "Il gusto delle cose buone." },
          ].map((t) => (
            <div key={t.title}>
              <t.icon size={29} />
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
        <p className="menu-note">
          Valutazioni e temi riportati dai dati forniti dal locale. Per le recensioni aggiornate
          consulta Google Maps.
        </p>
      </div>
      <BookingBanner />
    </main>
  );
}
