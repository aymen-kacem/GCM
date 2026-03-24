import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const members = [
  { 
    photo: team1, 
    name: "Ahmed Ben Ali", 
    role: "Ingénieur Structure Senior",
    experience: "15 ans d'expérience",
    email: "ahmed.benali@gcm-tunisia.com",
    description: "Expert en conception des structures métalliques complexes. Il a dirigé plusieurs grands projets d'infrastructures à l'échelle nationale et internationale.",
    skills: ["Calcul de structures", "Robot Structural Analysis", "Tekla Structures", "Eurocodes"]
  },
  { 
    photo: team2, 
    name: "Sana Trabelsi", 
    role: "Ingénieure Calcul",
    experience: "8 ans d'expérience",
    email: "sana.trabelsi@gcm-tunisia.com",
    description: "Spécialisée dans la modélisation et la vérification des charpentes métalliques. Rigoureuse et passionnée par les défis techniques.",
    skills: ["Modélisation 3D", "Analyse par éléments finis", "AutoCAD", "Optimisation des coûts"]
  },
  { 
    photo: team3, 
    name: "Karim Jlassi", 
    role: "Dessinateur Projeteur",
    experience: "12 ans d'expérience",
    email: "karim.jlassi@gcm-tunisia.com",
    description: "Maître dans l'art des plans de détail. Il assure la liaison entre les calculs d'ingénierie et la fabrication en atelier avec une grande précision.",
    skills: ["Tekla Structures", "Dessin industriel", "Plans de montage", "Nomenclature"]
  },
  { 
    photo: team4, 
    name: "Fatma Gharbi", 
    role: "Responsable Administratif",
    experience: "10 ans d'expérience",
    email: "fatma.gharbi@gcm-tunisia.com",
    description: "Pilier de l'organisation interne, elle gère la coordination entre les différents départements et garantit la bonne exécution des démarches administratives.",
    skills: ["Gestion de projet", "Administration", "Ressources Humaines", "Communication"]
  },
];

const Team = () => {
  return (
    <section id="equipe" className="section-padding bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Équipe</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Notre équipe
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member) => (
            <Dialog key={member.name}>
              <DialogTrigger asChild>
                <div
                  className="glass-card overflow-hidden group hover:shadow-xl transition-all duration-300 text-center cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-foreground font-sans">{member.name}</h3>
                    <p className="text-sm text-accent mt-1">{member.role}</p>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                  <DialogTitle className="text-xl">{member.name}</DialogTitle>
                  <DialogDescription className="text-md text-accent">{member.role}</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-5 py-2">
                  <div className="w-24 h-24 mx-auto overflow-hidden rounded-full border-4 border-accent/20">
                    <img 
                      src={member.photo} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">À propos</h4>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{member.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-sm text-foreground">Expérience</h4>
                        <p className="text-sm text-muted-foreground mt-1">{member.experience}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-foreground">Contact</h4>
                        <a href={`mailto:${member.email}`} className="text-sm text-primary hover:text-accent transition-colors mt-1 block truncate">
                          {member.email}
                        </a>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-2">Compétences clés</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.skills.map((skill, index) => (
                          <span key={index} className="px-2.5 py-1 bg-accent/10 border border-accent/20 text-accent text-xs font-medium rounded-full">
                            {skill}
                          </span>
                        ))}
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

export default Team;
