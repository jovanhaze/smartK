export default function ProcessSteps() {
  const steps = [
    {
      number: "1",
      title: "Discovery",
      description: "We learn about your business, goals, and challenges to create the right solution."
    },
    {
      number: "2",
      title: "Strategy",
      description: "We develop a custom plan that fits your budget and timeline."
    },
    {
      number: "3",
      title: "Implementation",
      description: "We build and deploy your solution with regular updates on progress."
    },
    {
      number: "4",
      title: "Support",
      description: "We provide ongoing support and optimization to ensure continued success."
    }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-bold text-4xl text-center text-card-foreground mb-4">
          How We Work
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          Our proven process ensures you get results that matter for your business
        </p>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center" data-testid={`step-${step.number}`}>
              <div className="w-16 h-16 bg-sidebar-primary text-sidebar-primary-foreground rounded-full flex items-center justify-center font-heading font-bold text-2xl mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="font-heading font-semibold text-xl text-card-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
