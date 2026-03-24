import { Facebook, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/Logo_GCM.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid sm:grid-cols-4 gap-10 mb-10">
          {/* Company */}
          <div className="sm:col-span-2">
            <div className="flex flex-col gap-4 mb-6">
              <img src={logo} alt="GCM Logo" className="h-24 w-auto brightness-0 invert object-contain self-start" />
              <h3 className="font-display text-2xl font-bold">
                GCM <span className="text-accent">Tunisia</span>
              </h3>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-sm mb-6">
              Bureau d'études spécialisé en structures métalliques et ingénierie industrielle depuis 2000.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=100070127131161#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                title="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://x.com/GCM07819870?lang=en"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                title="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.youtube.com/channel/UCCT7B9CjL7UjxI-RGaEaANg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                title="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-sm mb-3 uppercase tracking-wider">Liens rapides</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              {["Accueil", "À propos", "Services", "Qualité", "Projets", "Clients", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l === "Accueil" ? "accueil" : l === "À propos" ? "apropos" : l === "Qualité" ? "qualite" : l.toLowerCase()}`} className="hover:text-accent transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-3 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li>
                <a
                  href="https://maps.app.goo.gl/PnfLyiPqRj2RSBLv9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  6 Rue Ibn Khaldoun,<br />Mégrine 2033, Tunisie
                </a>
              </li>
              <li>
                <p>(+216) 98 44 54 67</p>
                <p>(+216) 74 65 59 55</p>
                <p className="text-xs opacity-60">Fax: 74 655 621</p>
              </li>
              <li>
                <a href="mailto:karim.gassara@gcm.tn" className="hover:text-accent transition-colors block">karim.gassara@gcm.tn</a>
                <a href="mailto:be@gcm.tn" className="hover:text-accent transition-colors block">be@gcm.tn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} GCM Tunisia. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
