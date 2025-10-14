import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import FAQAccordion from "@/components/FAQAccordion";
import Footer from "@/components/Footer";

export default function ContactPage() {
  //todo: remove mock functionality
  const contactFaqs = [
    {
      question: "How quickly will you respond to my message?",
      answer: "We respond to all inquiries within 24 hours during business days. For urgent matters, we'll often respond much sooner."
    },
    {
      question: "Do you offer free consultations?",
      answer: "Yes! We offer free initial consultations to understand your needs and provide recommendations. There's no obligation to move forward."
    },
    {
      question: "What information should I include in my message?",
      answer: "Tell us about your business, current challenges, and goals. The more details you provide, the better we can tailor our response to your needs."
    },
    {
      question: "Do you work with businesses outside North America?",
      answer: "Our primary focus is on the US, Mexico, and Canada, but we're open to discussing projects with businesses in other regions on a case-by-case basis."
    }
  ];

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
      <FAQAccordion faqs={contactFaqs} />
      <Footer />
    </div>
  );
}
