import technip from "@/assets/Technip.png";
import total from "@/assets/Logo_TotalEnergies.png";
import alstom from "@/assets/Alstom_logo.svg.png";
import cnim from "@/assets/LOGO_CNIM_Systèmes_Industriels_transparent.png";
import arkema from "@/assets/arkema-logo.webp";

const clients = [
  { name: "Technip", logo: technip },
  { name: "TotalEnergies", logo: total },
  { name: "Alstom", logo: alstom },
  { name: "CNIM", logo: cnim },
  { name: "Arkema", logo: arkema },
];

const Clients = () => {
  return (
    <section id="clients" className="py-20 bg-white overflow-hidden border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Partenariat</p>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            Ils nous font confiance
          </h2>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 hover:opacity-100 transition-opacity duration-500">
          {clients.map((client) => (
            <div key={client.name} className="grayscale hover:grayscale-0 transition-all duration-300 w-32 md:w-40 h-20 flex items-center justify-center p-2">
              <img 
                src={client.logo} 
                alt={client.name} 
                className="max-w-full max-h-full object-contain filter drop-shadow-sm" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
