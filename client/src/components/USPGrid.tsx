import { DollarSign, TrendingUp, Globe } from "lucide-react";

export default function USPGrid() {
  const usps = [
    {
      icon: DollarSign,
      title: "Affordable",
      description: "Premium solutions at small business prices"
    },
    {
      icon: TrendingUp,
      title: "Scalable",
      description: "Solutions that grow with your business"
    },
    {
      icon: Globe,
      title: "Bilingual",
      description: "English & Spanish support for diverse markets"
    }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          {usps.map((usp) => {
            const Icon = usp.icon;
            return (
              <div key={usp.title} className="text-center" data-testid={`usp-${usp.title.toLowerCase()}`}>
                <div className="flex justify-center mb-6 text-primary">
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-card-foreground mb-3">
                  {usp.title}
                </h3>
                <p className="text-muted-foreground">
                  {usp.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
