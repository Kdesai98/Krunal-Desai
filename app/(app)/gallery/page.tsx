import Link from "next/link";
import { getGalleryPage } from "@/lib/globals";
import Imgix from "@/components/Imgix";

export default async function GalleryHome() {
  const { locations } = await getGalleryPage();
  return (
    <main className="paper archive">
      <p className="eyebrow">Photography by Krunal Desai</p>
      <h1>Gallery</h1>
      <div className="places">
        {locations.map((place, i) => {
          if (typeof place === "string" || !place.slug) return null;
          const image = place.featuredImage;
          return (
            <Link key={place.id} href={"/gallery/" + place.slug}>
              {typeof image !== "string" && image?.filename &&
                <Imgix src={image.filename} alt={image.alt} priority={i < 2} fill
                  sizes="(max-width:720px) 92vw, 46vw" />}
              <span className="glass action">{place.title} ↗</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
