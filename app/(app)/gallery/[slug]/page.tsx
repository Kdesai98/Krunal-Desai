import { notFound } from "next/navigation";
import Link from "next/link";
import { getLocation } from "@/lib/locations";
import { photosOf } from "@/lib/photos";
import Portfolio from "@/components/Portfolio";
import Imgix from "@/components/Imgix";

export default async function Gallery({ params }: { params: { slug: string } }) {
  const location = await getLocation((await params).slug);
  if (!location) notFound();
  const [cover] = photosOf([location.featuredImage]);
  return (
    <main>
      <div className="wild banner">
        {cover && <Imgix priority src={cover.filename} alt={cover.alt} fill sizes="max(100vw, 95vh)" quality={90} />}
        <div className="wild-title">
          <Link className="eyebrow" href="/gallery">← Gallery</Link>
          <h1>{location.title}</h1>
        </div>
      </div>
      {location.sublocations?.map((place, i) => (
        <section className="paper region" key={place.id || i} id={place.slug || undefined}>
          <h2>{place.title}</h2>
          <p>{place.shortDescription}</p>
          {place.coordinates && <a href={"https://www.google.com/maps/place/" + place.coordinates[1] + "," + place.coordinates[0]}>View on map ↗</a>}
          <Portfolio photos={photosOf(place.images?.map(p => p.image) || [])} />
        </section>
      ))}
    </main>
  );
}
