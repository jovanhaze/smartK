import TeamCard from "./TeamCard";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials?: string;
  image?: string;
}

interface TeamGridProps {
  members: TeamMember[];
}

export default function TeamGrid({ members }: TeamGridProps) {
  return (
    <section id="team-section" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-bold text-4xl text-center text-foreground mb-4">
          Meet Our Team
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Dedicated professionals working together to make your business dreams a reality
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {members.map((member) => (
            <div key={member.name} className="bg-card border border-card-border rounded-xl p-6 space-y-4">
              <div className="flex justify-center">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                    <span className="font-heading font-bold text-3xl text-sidebar-primary">
                      {member.initials || member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
              </div>
              <div className="text-center">
                <h3 className="font-heading font-semibold text-xl text-card-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-sidebar-primary font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-muted-foreground">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
