import { Award, CheckCircle, Users } from "lucide-react";

const stats = [
  { icon: Award, value: "20+", label: "Années d'expérience" },
  { icon: CheckCircle, value: "100+", label: "Projets réalisés" },
  { icon: Users, value: "15+", label: "Ingénieurs qualifiés" },
];

const About = () => {
  return (
    <section id="apropos" className="section-padding bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">À propos</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Un savoir-faire reconnu
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Fondée en 2000, <strong className="text-foreground">GCM Tunisia</strong> est un bureau d'études spécialisé dans l'ingénierie des structures métalliques. Basée en Tunisie, notre société accompagne ses clients dans la conception, le calcul et la modélisation de projets industriels d'envergure.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Grâce à une équipe d'ingénieurs expérimentés et aux technologies les plus avancées, nous livrons des études de haute qualité pour des structures industrielles, pétrochimiques et commerciales à travers le monde.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <stat.icon className="mx-auto mb-3 text-accent" size={32} />
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
