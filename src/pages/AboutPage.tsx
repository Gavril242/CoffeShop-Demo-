import { TopLeftDecoration, TopRightDecoration, SectionDivider } from "@/components/BotanicalDecorations";

export default function AboutPage() {
  return (
    <section className="relative py-20">
      <TopLeftDecoration />
      <TopRightDecoration />
      <div className="container max-w-3xl">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-primary md:text-5xl">About Us</h1>
          <p className="mt-4 text-lg text-muted-foreground">The story behind the glass.</p>
        </div>

        <SectionDivider />

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <p>
            barelab was born from a simple dream: to create a space where the beauty of a
            Parisian garden greenhouse meets the craft of specialty coffee. We believe that the
            best moments are cultivated — slowly, intentionally, and surrounded by nature.
          </p>

          <div className="aspect-video overflow-hidden rounded-lg bg-muted">
            <img
              src="/placeholder.svg"
              alt="The barelab greenhouse interior"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <p>
            Our greenhouse was designed to flood every corner with natural light, nurturing both
            our extensive collection of botanical plants and the wellbeing of our guests. Every
            herb in your tea, every garnish on your plate, is grown steps away from your table.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">Our Philosophy</h2>
          <p>
            We source our beans from ethical farms that share our respect for nature. Each blend
            is roasted in small batches and brewed with precision. Our pastries are baked
            fresh each morning using heritage French techniques.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">The Team</h2>
          <p>
            From our head barista to our resident gardener, every member of the barelab family
            brings passion and expertise. We're here to make your visit feel like stepping into a
            Parisian dream.
          </p>
        </div>
      </div>
    </section>
  );
}
