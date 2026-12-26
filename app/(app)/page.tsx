import { getHomePage } from "@/lib/globals";
import { photosOf } from "@/lib/photos";
import Portfolio from "@/components/Portfolio";
import NewsletterSection from "@/components/NewsletterSection";
import Link from "next/link";
import Imgix from "@/components/Imgix";

export default async function Home() {
  const { firstSection, secondSection, thirdSection, fourthSection, instagramBackground } = await getHomePage();
  const featured = photosOf([firstSection.featuredImage, secondSection.featuredImage,
    thirdSection.featuredImage, fourthSection.featuredImage, instagramBackground.featuredImage]);
  const [portrait] = photosOf([thirdSection.portraitPhoto]);
  const destinations = [
    { href: "/gallery", label: "Gallery", image: fourthSection.galleryPhoto },
    { href: "/map", label: "Explore the map", image: fourthSection.blogPhoto },
  ];

  return (
    <main>
      <Portfolio hero photos={featured} />
      <section className="paper intro">
        {portrait && <div className="portrait"><Imgix src={portrait.filename} alt={portrait.alt} fill sizes="(max-width:720px) 80vw, 35vw" /></div>}
        <div>
          <h2 className="eyebrow">Behind the lens</h2>
          <p>Since my youth, marveling at the natural world and being so
                fortunate to be able to observe wildlife in their breathtaking
                habitats has instilled a sense of reverence for the pristine
                environments to which I have traveled. Through wildlife
                photography, I have now been blessed to share cherished moments
                with the stunning animals of this planet.</p>
          <Link href="/biography">Biography ↗</Link>
        </div>
      </section>
      <div className="paper places">
        {destinations.map(({ href, label, image }) => (
          <Link key={href} href={href}>
            {photosOf([image]).map(p => <Imgix key={p.filename} src={p.filename} alt={p.alt} fill sizes="(max-width:720px) 92vw, 46vw" />)}
            <span className="action glass">{label} ↗</span>
          </Link>
        ))}
      </div>
      <blockquote className="verse">
        My travels began at the blossoming of such primordial valleys,
              <br />
              Where the flute&apos;s melody lit my path through hinterlands
              under moonless nights.
              <br />
              Thou vast endlessness offers forth sweet hymns and vessels of
              sunlight, <br />
              Encouraging me to seek out transcendent wisdom of all benevolent
              souls. <br />
            <br />
              Over dignified mountains and stoic deserts,
              <br />
              I wander for the halcyon days of awe be placed into this modest
              bowl of alms.
              <br />
              For my journey&apos;s search delves within the longing for radiant
              dancing in a cove of dreamscapes,
              <br />
              Amongst all those who bear witness to love and reverence — for
              humbled entry, into voyages of storm and still.
            
      </blockquote>
      <NewsletterSection />
    </main>
  );
}
