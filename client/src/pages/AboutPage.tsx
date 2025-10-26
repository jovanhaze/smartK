import Header from "@/components/Header";
import AboutHero from "@/components/AboutHero";
import MissionStorySection from "@/components/MissionStorySection";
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
      <AboutHero />
      <MissionStorySection />
      <TeamGrid members={teamMembers} />
      <ValuesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
