import ContactForm from "@/components/ContactForm";
import ImageSection from "@/components/ImageSection";
import { getContactPage } from "@/lib/globals";

export default async function ContactPage() {
  const contactPage = await getContactPage();

  if (typeof contactPage.featuredImage === "string") {
    return;
  }

  return (
    <main>
      <ImageSection
        image={contactPage.featuredImage}
        priority
        halfHeight
        bgClassName="bg-gradient-to-t from-black/60 to-transparent"
      >
        <div className="wild-title"><h1>Contact</h1></div>
      </ImageSection>
      <div className="w-full flex flex-col justify-center items-center text-slate-600 pt-12 pb-40">
        <div className="w-full max-w-2xl px-8">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
