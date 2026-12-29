/* Pagina Menu (/menu): schede, ricerca ed elenco piatti. I prezzi sono in lib/menu-data.json. */
import { pizzaDelMese } from "@/components/pizza-mese";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Search, Phone } from "lucide-react";
import items from "@/lib/menu-data.json";
import { matchesMenu } from "@/lib/menu-search";
import { pageHead, phone } from "@/lib/restaurant";
import { SectionTitle } from "@/components/site";
export const Route = createFileRoute("/menu")({
  validateSearch: z.object({ q: z.string().optional(), tab: z.string().optional() }),
  head: () =>
    pageHead(
      "Il menu | Calidarium, Caldiero",
      "Tutte le pizze, la cucina, le insalatone, il menu bimbi e i dolci di Calidarium. Cerca per nome o ingrediente.",
    ),
  component: MenuPage,
});
// La pizza del mese compare dopo la sesta pizza.
const tutti = [...items.slice(0, 6), pizzaDelMese, ...items.slice(6)];
// Nomi delle schede.
const tabs = ["Pizze", "Cucina", "Insalatone", "Bimbi", "Dolci", "Bevande"];

// La scheda e il testo cercato sono salvati nell'indirizzo della pagina.
function MenuPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const tab = tabs.includes(search.tab ?? "") ? search.tab : "Pizze";
  const q = search.q ?? "";
  // Quali categorie mostrare in ciascuna scheda.
  const categories =
    tab === "Bevande"
      ? [
          "Birre alla spina",
          "Birre in bottiglia",
          "Bibite",
          "Liquori e caffetteria",
          "Vini alla spina",
        ]
      : tab === "Pizze"
        ? ["Pizze", "Pizze bianche (senza pomodoro)"]
        : tab === "Cucina"
          ? ["Antipasti", "Primi", "Secondi", "Contorni"]
          : tab === "Bimbi"
            ? ["Menu bimbi"]
            : [tab];
  // Con una ricerca attiva si cerca in tutto il menu.
  const filtered = tutti.filter(
    (i) => matchesMenu(i, q) && (q.trim() || categories.includes(i.category)),
  );
  // Elenco delle categorie da visualizzare.
  const groups = [...new Set(filtered.map((i) => i.category))];
  return (
    <main className="wrap page-content">
      <SectionTitle
        eyebrow="IL PIACERE DI SCEGLIERE"
        title="Il nostro menu."
        text="Dalla prima fetta all’ultimo boccone. Scegli quello che ti fa stare bene."
      />
      {/* Pulsanti delle schede e casella di ricerca. */}
      <div className="menu-controls">
        <div className="menu-tabs" role="tablist" aria-label="Categorie del menu">
          {tabs.map((t) => (
            <button
              role="tab"
              aria-selected={tab === t}
              key={t}
              onClick={() => navigate({ search: { tab: t } })}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="search-box">
          <Search size={18} />
          <input
            aria-label="Cerca nel menu"
            placeholder="Cerca un piatto o un ingrediente"
            value={q}
            onChange={(e) =>
              navigate({
                search: { ...search, q: e.target.value },
                replace: true,
                resetScroll: false,
              })
            }
          />
        </label>
      </div>
      {q && (
        <p className="search-summary">
          {filtered.length} risultati in tutto il menu per “{q}”
        </p>
      )}
      {groups.map((category) => (
        <section className="menu-category" key={category}>
          <h2>{category}</h2>
          <div className="menu-grid">
            {filtered
              .filter((i) => i.category === category)
              .map((i) => (
                <article
                  className={"speciale" in i ? "menu-item pizza-mese" : "menu-item"}
                  key={i.name}
                >
                  <div>
                    {"speciale" in i && <span>★ Pizza del mese</span>}
                    <h3>{i.name}</h3>
                    {i.ingredients && <p>{i.ingredients}</p>}
                  </div>
                  {i.price !== null && <strong>€ {i.price.toFixed(2).replace(".", ",")}</strong>}
                </article>
              ))}
          </div>
        </section>
      ))}
      {!filtered.length && (
        <div className="empty-state">
          <h2>Nessun piatto trovato.</h2>
          <p>Prova un altro nome o ingrediente.</p>
          <button className="button outline" onClick={() => navigate({ search: { tab } })}>
            Mostra il menu
          </button>
        </div>
      )}
      <p className="menu-note">
        Prezzi e disponibilità da confermare con il locale. Per allergeni chiedere al personale.
      </p>
      {/* Invito a ordinare da asporto. */}
      <div className="takeaway">
        <div>
          <h2>Il Calidarium, anche a casa tua.</h2>
          <p>Per ordinare l’asporto, chiamaci.</p>
        </div>
        <a className="button" href={phone}>
          <Phone size={17} />
          389 062 9051
        </a>
      </div>
    </main>
  );
}
