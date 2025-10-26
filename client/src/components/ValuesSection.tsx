import { Layers, Target, Users } from "lucide-react";

export default function ValuesSection() {
  const values = [
    {
      icon: Layers,
      title: "Transparency",
      description: "Clear communication, honest pricing, and no hidden surprises. You always know what you're getting."
    },
    {
      icon: Target,
      title: "Results-Focused",
      description: "Every solution we build is designed to deliver measurable results for your business."
    },
    {
      icon: Users,
      title: "Partnership",
      description: "We're not just service providers - we're your long-term partners in business growth."
    }
  ];

  return (
    <section id="values-section" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-bold text-4xl text-center text-card-foreground mb-16">
          What Drives Us
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="text-center p-6" data-testid={`value-${value.title.toLowerCase()}`}>
                <div className="flex justify-center mb-6 text-sidebar-primary">
                  <Icon className="w-12 h-12" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-card-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
