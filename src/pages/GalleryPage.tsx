export default function GalleryPage() {
  const images = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    alt: `Barelab greenhouse scene ${i + 1}`,
  }));

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-primary md:text-5xl">Gallery</h1>
          <p className="mt-4 text-muted-foreground">Moments captured under glass.</p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {images.map((img) => (
            <div
              key={img.id}
              className="group aspect-square overflow-hidden rounded-lg bg-muted transition-shadow hover:shadow-lg"
            >
              <img
                src="/placeholder.svg"
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
