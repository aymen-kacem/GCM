import { MonitorSmartphone } from "lucide-react";

const technologies = [
  {
    name: "Tekla Structures",
    description: "Modélisation 3D avancée pour la construction métallique et béton.",
  },
  {
    name: "Robot Structural Analysis",
    description: "Calcul et analyse de structures par éléments finis.",
  },
  {
    name: "Advance Design",
    description: "Logiciel de calcul de structures selon les Eurocodes.",
  },
  {
    name: "AutoCAD",
    description: "Dessin technique 2D/3D et plans d'exécution détaillés.",
  },
];

const Technologies = () => {
  return (
    <section id="technologies" className="section-padding bg-muted">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Technologies</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Nos outils logiciels
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="glass-card p-8 text-center group hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/20 transition-colors duration-300">
                <MonitorSmartphone className="text-accent" size={28} />
              </div>
              <h3 className="text-base font-semibold text-foreground font-sans mb-2">{tech.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{tech.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
