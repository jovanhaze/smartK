import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import TeamCard from "./TeamCard";

export default function TeamPreview() {
  //todo: remove mock functionality
  const teamMembers = [
    {
      name: "Jovan Palomera",
      role: "Director of Strategy & Solutions",
      initials: "JP"
    },
    {
      name: "Christian De La Rosa",
      role: "Director of Operations",
      initials: "CD"
    },
    {
      name: "Sofia Martínez",
      role: "Lead Web Designer",
      initials: "SM"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-bold text-4xl text-center text-foreground mb-4">
          Meet Our Team
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Remote experts across the Americas, working together for your success
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {teamMembers.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
        <div className="text-center">
          <Link href="/about">
            <button className="inline-flex items-center justify-center min-h-10 px-8 text-base font-medium rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors" data-testid="button-meet-team">
              Meet the Full Team
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
