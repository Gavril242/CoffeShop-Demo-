import { Button } from "@/components/ui/button";
import { SectionDivider } from "@/components/BotanicalDecorations";

const menuSections = [
  {
    title: "Coffee & Espresso",
    items: [
      { name: "Greenhouse Espresso", price: "€3.50", desc: "Bold, smooth, single origin" },
      { name: "Botanical Latte", price: "€5.00", desc: "Lavender & oat milk" },
      { name: "Pour Over", price: "€4.50", desc: "Seasonal rotating single origin" },
      { name: "Cold Brew", price: "€4.50", desc: "Steeped 18 hours, silky finish" },
    ],
  },
  {
    title: "Tea & Infusions",
    items: [
      { name: "Garden Chamomile", price: "€4.00", desc: "Dried in-house from our garden" },
      { name: "Matcha Ceremony", price: "€5.50", desc: "Ceremonial grade, whisked to order" },
      { name: "Earl Grey Bloom", price: "€4.00", desc: "Classic bergamot with cornflower" },
    ],
  },
  {
    title: "Pastries & Light Bites",
    items: [
      { name: "Croissant au Beurre", price: "€3.50", desc: "French butter, flaky layers" },
      { name: "Tartine du Jour", price: "€8.00", desc: "Seasonal open-faced sandwich" },
      { name: "Greenhouse Salad", price: "€9.50", desc: "Herbs picked from our garden" },
      { name: "Gâteau du Jour", price: "€6.00", desc: "Daily cake selection" },
    ],
  },
];

export default function MenuPage() {
  return (
    <section className="py-20">
      <div className="container max-w-3xl">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-primary md:text-5xl">Our Menu</h1>
          <p className="mt-4 text-muted-foreground">
            Seasonal, botanical, crafted with care.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button>Download PDF Menu</Button>
            <Button variant="outline" asChild>
              <a href="https://order.barelab.com" target="_blank" rel="noopener noreferrer">
                Order Online Now
              </a>
            </Button>
          </div>
        </div>

        {menuSections.map((section) => (
          <div key={section.title} className="mt-12">
            <SectionDivider />
            <h2 className="text-center font-heading text-2xl font-semibold text-primary">
              {section.title}
            </h2>
            <ul className="mt-6 space-y-4">
              {section.items.map((item) => (
                <li key={item.name} className="flex items-baseline justify-between border-b pb-3">
                  <div>
                    <span className="font-medium">{item.name}</span>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <span className="ml-4 shrink-0 font-heading text-primary">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
