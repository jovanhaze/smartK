import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import FAQAccordion from "@/components/FAQAccordion";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHeader
        title="Let's Build Something Smart"
        description="Ready to transform your business? Get started with a free consultation and discover how we can help you launch, automate, and grow."
      />
      <section className="py-20 bg-background">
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
