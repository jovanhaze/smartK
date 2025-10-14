import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import TeamGrid from "@/components/TeamGrid";
import ValuesSection from "@/components/ValuesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function AboutPage() {
  //todo: remove mock functionality
  const teamMembers = [
    {
      name: "Jovan Palomera",
      role: "Director of Strategy & Solutions",
      bio: "Strategic visionary with over 8 years of experience helping businesses leverage technology for growth. Specializes in digital transformation and automation strategies.",
      initials: "JP"
    },
    {
      name: "Christian De La Rosa",
      role: "Director of Operations",
      bio: "Operations expert focused on delivering projects on time and exceeding client expectations. Ensures smooth processes from concept to completion.",
      initials: "CD"
    },
    {
      name: "Sofia Martínez",
      role: "Lead Web Designer",
      bio: "Creative designer with a passion for creating beautiful, functional websites that convert visitors into customers. Expert in modern design trends.",
      initials: "SM"
    },
    {
      name: "Javier Torres",
      role: "Automation Engineer",
      bio: "Technical specialist in AI and automation solutions. Builds custom workflows that save businesses time and increase efficiency.",
      initials: "JT"
    },
    {
      name: "Andrea Gomez",
      role: "Client Success Manager",
      bio: "Dedicated to ensuring every client achieves their goals. Provides ongoing support and guidance throughout your journey with Smart Klix.",
      initials: "AG"
    },
    {
      name: "Diego Morales",
      role: "SEO & Content Strategist",
      bio: "SEO expert focused on improving search rankings and driving organic traffic. Creates content strategies that attract and engage your target audience.",
      initials: "DM"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHeader
        title="Who We Are"
        description="A team of digital experts passionate about helping small businesses succeed in the digital world."
      />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-4xl text-center text-foreground mb-12">
            Our Story
          </h2>
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-muted-foreground">
            <p>
              Smart Klix was founded to help small businesses grow through better websites, smarter automation, and real results online. We bridge the gap between technology and entrepreneurs who don't have time to figure it all out.
            </p>
            <p>
              Our remote team spans across the United States, Mexico, and Canada, bringing together diverse perspectives and expertise to deliver solutions that work in today's competitive digital landscape.
            </p>
            <p>
              We believe every business deserves access to professional digital tools and strategies, regardless of size or budget. That's why we focus on delivering affordable, scalable solutions that grow with your business.
            </p>
          </div>
        </div>
      </section>
      <TeamGrid members={teamMembers} />
      <ValuesSection />
      <CTASection
        title="Ready to Work Together?"
        description="Let's discuss how our team can help you achieve your business goals. Get started with a free consultation today."
        primaryButtonText="Start Your Project"
        primaryButtonHref="/contact"
        secondaryButtonText="View Our Services"
        secondaryButtonHref="/services"
      />
      <Footer />
    </div>
  );
}
