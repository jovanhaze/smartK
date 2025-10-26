import { useEffect } from "react";
import Header from "@/components/Header";
import ContactHero from "@/components/ContactHero";
import ContactInfoHours from "@/components/ContactInfoHours";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import FAQAccordion from "@/components/FAQAccordion";
import Footer from "@/components/Footer";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | Smart Klix";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get in touch with Smart Klix. Book a free consultation to discuss intelligent websites, automation, and digital systems that grow with your business.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ContactHero />
      <ContactInfoHours />
      <section id="contact-form" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8 max-w-6xl mx-auto">
            <div className="md:col-span-3">
              <ContactForm />
            </div>
            <div className="md:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
      <FAQAccordion />
      <Footer />
    </div>
  );
}
