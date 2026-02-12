import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TopLeftDecoration, TopRightDecoration, SectionDivider, FloralAccent } from "@/components/BotanicalDecorations";

const Index = () => {
  return (
    <>
      {/* Hero with curved bottom mask */}
      <section className="relative overflow-hidden">
        <TopLeftDecoration />
        <TopRightDecoration />

        <div
          className="relative flex min-h-[70vh] items-center justify-center md:min-h-[80vh]"
          style={{
            clipPath: "ellipse(130% 90% at 50% 10%)",
          }}
        >
          {/* Placeholder hero image */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/10 to-muted" />
          <img
            src="/placeholder.svg"
            alt="Barelab greenhouse coffee shop interior"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            loading="eager"
          />

          <div className="relative z-10 px-6 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
              A Parisian Greenhouse Experience
            </p>
            <h1 className="font-heading text-5xl font-bold leading-tight text-primary md:text-7xl lg:text-8xl">
              barelab
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
              Where botanical beauty meets artisan coffee, in the heart of a sun-filled greenhouse.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link to="/menu">Explore Our Menu</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Visit Us</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Centered logo mark at curve transition */}
        <div className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 translate-y-1/2">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border bg-background shadow-md">
            <span className="font-heading text-lg font-bold text-primary">b</span>
          </div>
        </div>
      </section>

      {/* Visit Us section */}
      <section className="relative py-24">
        <FloralAccent className="absolute right-4 top-8 opacity-50" />
        <div className="container max-w-3xl text-center">
          <SectionDivider />
          <h2 className="font-heading text-3xl font-semibold text-primary md:text-4xl">
            Visit Our Greenhouse
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground leading-relaxed">
            Step through the glass doors into a world of lush greenery and handcrafted
            beverages. Our greenhouse café is open daily from 7am to 7pm, offering a tranquil
            escape in the heart of the city.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Morning Light", desc: "Sunrise brews & fresh pastries from 7am" },
              { title: "Garden Lunch", desc: "Seasonal salads & sandwiches, 11am–3pm" },
              { title: "Golden Hour", desc: "Afternoon tea & botanical cocktails until 7pm" },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border bg-card p-6">
                <h3 className="font-heading text-lg font-medium text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-card py-20">
        <div className="container text-center">
          <h2 className="font-heading text-3xl font-semibold text-primary">A Glimpse Inside</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg bg-muted">
                <img
                  src="/placeholder.svg"
                  alt={`Gallery preview ${i + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-8">
            <Link to="/gallery">View Full Gallery</Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Index;
