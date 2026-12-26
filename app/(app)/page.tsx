import { getHomePage } from "@/lib/globals";
import { photosOf } from "@/lib/photos";
import Imgix from "@/components/Imgix";
import Image from "next/image";
import Link from "next/link";
import indicator from "./ScrollIndicator.svg";
import separator from "./FancySeparator.svg";
import Reveal from "@/components/Reveal";
import type { Media } from "@/payload/payload-types";

function Photograph({ media, priority = false }: { media: Media | string; priority?: boolean }) {
  const [image] = photosOf([media]);
  if (!image) return null;
  const ratio = image.width && image.height ? image.width / image.height : 1.5;
  return <div className="landscape" data-rise>
    <Imgix src={image.filename} alt={image.alt} fill priority={priority}
      quality={90} sizes={"max(100vw, " + Math.ceil(100 * ratio) + "vh)"} />
  </div>;
}

export default async function Home() {
  const { firstSection, secondSection, thirdSection, fourthSection } = await getHomePage();
  const [portrait] = photosOf([thirdSection.portraitPhoto]);
  const routes = [
    { href: "/map", title: "Experience My Journeys", action: "View Map", media: fourthSection.blogPhoto },
    { href: "/gallery", title: "Wilderness of the World", action: "View Gallery", media: fourthSection.galleryPhoto },
  ];

  return (
    <main className="field">
      <Reveal />
      <section className="opening">
        <Photograph media={firstSection.featuredImage} priority />
        <div className="identity" data-rise>
          <h1>Krunal Desai</h1>
          <Image src={separator} alt="" width={300} />
          <p>Wildlife Photographer</p>
        </div>
        <a className="scroll-link" href="#poem">Scroll<Image src={indicator} alt="" width={18} /></a>
      </section>
      <section id="poem" aria-label="Poem">
        <Photograph media={secondSection.featuredImage} />
        <blockquote>
          <p data-rise>My travels began at the blossoming of such primordial valleys,
              <br />
              Where the flute&apos;s melody lit my path through hinterlands
              under moonless nights.
              <br />
              Thou vast endlessness offers forth sweet hymns and vessels of
              sunlight, <br />
              Encouraging me to seek out transcendent wisdom of all benevolent
              souls.</p>
          <p data-rise>Over dignified mountains and stoic deserts,
              <br />
              I wander for the halcyon days of awe be placed into this modest
              bowl of alms.
              <br />
              For my journey&apos;s search delves within the longing for radiant
              dancing in a cove of dreamscapes,
              <br />
              Amongst all those who bear witness to love and reverence — for
              humbled entry, into voyages of storm and still.</p>
        </blockquote>
      </section>
      <section className="peregrine" aria-label="About Krunal">
        <Photograph media={thirdSection.featuredImage} />
        <div className="field-note" data-rise>
          <div className="headshot">
            {portrait && portrait.filename !== "1c.jpg" ?
              <Imgix src={portrait.filename} alt={portrait.alt} fill sizes="160px" /> :
              <Image src="/portrait.jpg" alt="Krunal Desai photographing wildlife" fill sizes="160px" />}
          </div>
          <div>
            <p>Since childhood, watching wildlife in its natural habitat has filled me with reverence for the wild places I’ve visited. Through photography, I’m fortunate to share a few of those moments with you.</p>
            <Link href="/biography">Biography <span aria-hidden>↗</span></Link>
          </div>
        </div>
      </section>
      <section className="journeys" aria-label="Explore my photographs">
        <Photograph media={fourthSection.featuredImage} />
        <div className="itinerary glass" data-rise>
          {routes.map(({href,title,action,media}) => {
            const [photo] = photosOf([media]);
            return (
              <Link key={href} href={href} data-rise>
                {photo && <div className="postage">
                  <Imgix src={photo.filename} alt={photo.alt} fill sizes="128px" />
                </div>}
                <div><h2>{title}</h2><span>{action} ↗</span></div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
