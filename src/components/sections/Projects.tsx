import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const projects = [
  {
    image: project1,
    name: "Complexe Pétrochimique",
    location: "Gabès, Tunisie",
    client: "National Oil Corporation",
    duration: "18 mois",
    status: "Terminé",
    description: "Étude et modélisation des structures métalliques pour un complexe pétrochimique.",
    details: "Ce projet de grande envergure a impliqué la conception de multiples plateformes, tuyauteries et supports pour résister aux environnements industriels difficiles, incluant des analyses sismiques complexes et de résistance à la corrosion.",
  },
  {
    image: project2,
    name: "Entrepôt Logistique",
    location: "Sfax, Tunisie",
    client: "Logistics Hub SA",
    duration: "6 mois",
    status: "En cours",
    description: "Conception d'un entrepôt métallique de 5 000 m² avec pont roulant.",
    details: "Structure optimisée pour réduire les coûts de matériaux tout en maintenant les standards de sécurité les plus élevés. L'installation comprend un pont roulant d'une capacité de 15 tonnes et des zones de stockage automatisées.",
  },
  {
    image: project3,
    name: "Usine Agroalimentaire",
    location: "Sousse, Tunisie",
    client: "Food Group",
    duration: "12 mois",
    status: "Terminé",
    description: "Calcul et plans d'exécution pour une usine de transformation.",
    details: "Le cahier des charges exigeait une conception répondant aux normes strictes d'hygiène alimentaire, avec un revêtement spécial et des structures sans espaces de rétention pour faciliter le nettoyage.",
  },
  {
    image: project4,
    name: "Centre Commercial",
    location: "Tunis, Tunisie",
    client: "Retail Invest",
    duration: "24 mois",
    status: "Terminé",
    description: "Structure métallique multi-niveaux avec toiture architecturale.",
    details: "Une conception architecturale audacieuse, avec de grandes portées et une toiture en verrière complexe. L'étude a compris de vastes atriums et des liaisons complexes entre les éléments en acier et le béton.",
  },
];

const Projects = () => {
  return (
    <section id="projets" className="section-padding bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Projets</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Nos réalisations
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Dialog key={project.name}>
              <DialogTrigger asChild>
                <div
                  className="glass-card overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground font-sans">{project.name}</h3>
                    <p className="text-sm text-accent font-medium mt-1">{project.location}</p>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{project.description}</p>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] overflow-hidden p-0">
                <div className="relative h-64 sm:h-72 w-full">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full border border-border">
                    <span className={`text-xs font-semibold ${project.status === 'Terminé' ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">{project.name}</DialogTitle>
                    <DialogDescription className="text-md text-accent font-medium">{project.location}</DialogDescription>
                  </DialogHeader>
                  <div className="mt-4 space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.details}
                    </p>

                    <div className="grid grid-cols-2 gap-6 pt-4 border-t border-border">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Client</p>
                        <p className="font-medium text-sm text-foreground">{project.client}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Durée</p>
                        <p className="font-medium text-sm text-foreground">{project.duration}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
