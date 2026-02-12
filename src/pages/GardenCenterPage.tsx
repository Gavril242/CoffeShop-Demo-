import { SectionDivider } from "@/components/BotanicalDecorations";

const plants = [
  { name: "Monstera Deliciosa", category: "Tropical", price: "€25" },
  { name: "Fiddle Leaf Fig", category: "Indoor", price: "€35" },
  { name: "String of Pearls", category: "Succulent", price: "€12" },
  { name: "Lavender Provençale", category: "Herb", price: "€8" },
  { name: "Pothos Golden", category: "Trailing", price: "€10" },
  { name: "Rosemary", category: "Herb", price: "€7" },
];

export default function GardenCenterPage() {
  return (
    <section className="py-20">
      <div className="container max-w-4xl">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-primary md:text-5xl">Garden Center</h1>
          <p className="mt-4 text-muted-foreground">
            Take a piece of our greenhouse home with you.
          </p>
        </div>

        <SectionDivider />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plants.map((plant) => (
            <div key={plant.name} className="group rounded-lg border bg-card p-6 transition-shadow hover:shadow-md">
              <div className="mb-4 aspect-square overflow-hidden rounded-md bg-muted">
                <img
                  src="/placeholder.svg"
                  alt={plant.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {plant.category}
              </p>
              <h3 className="mt-1 font-heading text-lg font-medium text-primary">{plant.name}</h3>
              <p className="mt-2 font-heading text-xl text-accent">{plant.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
