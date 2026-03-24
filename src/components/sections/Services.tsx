import { Calculator, Compass, Box, Factory, Wrench } from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Calcul de structures",
    description: "Analyses statiques et dynamiques selon les normes européennes et internationales.",
  },
  {
    icon: Compass,
    title: "Conception de structures métalliques",
    description: "Conception optimisée de charpentes, portiques et ossatures métalliques.",
  },
  {
    icon: Box,
    title: "Modélisation 3D Tekla",
    description: "Modélisation détaillée avec Tekla Structures pour la fabrication et le montage.",
  },
  {
    icon: Factory,
    title: "Études d'ingénierie industrielle",
    description: "Études complètes pour usines, entrepôts et installations industrielles.",
  },
  {
    icon: Wrench,
    title: "Assistance technique de projets",
    description: "Suivi et accompagnement technique tout au long du cycle de vie du projet.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-muted">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Services</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Nos domaines d'expertise
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="glass-card p-8 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors duration-300">
                <service.icon className="text-accent" size={28} />
              </div>
              <h3 className="text-lg font-semibold text-foreground font-sans mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
