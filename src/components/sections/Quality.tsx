import qualiteImg from "@/assets/Qualite.png";
import { CheckCircle2 } from "lucide-react";

const Quality = () => {
  const points = [
    "L'amélioration continue des performances du système de management qualité ISO 9001 Version 2015.",
    "Le développement de l'activité commerciale et maintenir notre image de marque.",
    "Priorisation de la satisfaction clients par la prise en compte de leurs besoins, leurs exigences et l'anticipation de leurs attentes.",
    "Le développement des ressources humaines par l'amélioration des compétences et la formation.",
    "Mettre à la disposition du personnel les ressources matériels nécessaires au bon déroulement de l'activité de réalisation.",
    "Garantir la réalisation des projets et services conformément aux exigences applicables."
  ];

  return (
    <section id="qualite" className="section-padding bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Engagement</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Notre Politique Qualité
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed text-lg italic border-l-4 border-accent pl-4">
                "Une démarche qualité mise en œuvre est pour nous le moyen essentiel par lequel nous réussissons à se distinguer et à valoriser notre image auprès de nos clients."
              </p>
              <p className="text-muted-foreground leading-relaxed mt-6">
                Nous nous sommes engagés de mettre en œuvre un Système de Management Qualité conformément au référentiel <strong>ISO 9001 version 2015</strong> tout en respectant les exigences légales et réglementaires applicables.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {points.map((point, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <div className="mt-1 bg-accent/10 rounded-full p-1 group-hover:bg-accent/20 transition-colors">
                    <CheckCircle2 className="text-accent w-4 h-4" />
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed font-medium">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-accent/5 rounded-2xl blur-xl group-hover:bg-accent/10 transition-all duration-500" />
            <div className="relative glass-card overflow-hidden rounded-2xl border-white/20 shadow-2xl">
              <img 
                src={qualiteImg} 
                alt="Certification ISO 9001:2015" 
                className="w-full h-auto object-contain p-8 group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-accent/20">
              <p className="text-accent font-bold text-sm tracking-wide">CERTIFIÉ ISO 9001:2015</p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl">
          <p className="text-sm leading-relaxed opacity-90 italic mb-6">
            Je m’engage en tant que Gérant à maintenir, entretenir et améliorer continuellement notre SMQ à travers la surveillance permanente de son fonctionnement, le suivi des audits internes et externes, les réunions, les revues de direction tout en mettant à la disposition du personnel toutes les ressources nécessaires à l’atteinte de nos objectifs.
          </p>
          <p className="text-sm leading-relaxed font-semibold">
            J’appelle tout le personnel de la GCM à adhérer à cette politique qualité et assurer sa mise en œuvre. Contribuons efficacement à la réalisation de nos objectifs et à l’amélioration continue de notre SMQ.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Quality;
