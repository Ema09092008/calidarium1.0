/* Pagina Chi siamo (/chi-siamo): storia del locale e quattro punti di forza. */
import { createFileRoute } from "@tanstack/react-router";
import { Flame, Leaf, Users, Sun } from "lucide-react";
import { pageHead } from "@/lib/restaurant";
import { SectionTitle, AboutContent, BookingBanner } from "@/components/site";
export const Route = createFileRoute("/chi-siamo")({
  head: () =>
    pageHead(
      "Chi siamo | Calidarium, Caldiero",
      "Un ristorante accogliente per famiglie e amici a Caldiero, con forno a legna, spazi ampi e terrazza esterna.",
    ),
  component: About,
});
function About() {
  return (
    <main>
      <div className="wrap page-content">
        <SectionTitle
          eyebrow="LA NOSTRA STORIA"
          title="Un posto dove sentirsi a casa."
          text="Il calore della tradizione, il piacere di ritrovarsi."
        />
        <AboutContent />
        <div className="values-grid">
          {[
            {
              icon: Flame,
              title: "La pizza, a legna",
              text: "Un impasto leggero e croccante, cotto nel forno a legna.",
            },
            {
              icon: Leaf,
              title: "Il gusto della freschezza",
              text: "Ingredienti freschi e sapori della cucina italiana e mediterranea.",
            },
            {
              icon: Users,
              title: "A tavola, insieme",
              text: "Spazi ampi, un ambiente informale e accogliente per famiglie e gruppi.",
            },
            {
              icon: Sun,
              title: "La nostra terrazza",
              text: "Il piacere di stare all’aperto e di condividere una bella serata.",
            },
          ].map((v) => (
            <div key={v.title}>
              <v.icon size={30} />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
      <BookingBanner />
    </main>
  );
}
