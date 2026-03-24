import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // placeholder
    alert("Message envoyé !");
    setForm({ nom: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-muted">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Contactez-nous
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Nom</label>
              <input
                type="text"
                required
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Message</label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-accent text-accent-foreground font-semibold text-sm hover:brightness-110 transition-all duration-200"
            >
              Envoyer le message
            </button>
          </form>

          {/* Info + Map */}
          <div className="space-y-6">
            <div className="glass-card p-8 space-y-5">
              <a 
                href="https://maps.app.goo.gl/PnfLyiPqRj2RSBLv9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-4 group hover:bg-accent/5 p-2 -m-2 rounded-lg transition-colors"
                title="S'y rendre avec Google Maps"
              >
                <MapPin className="text-accent shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-foreground text-sm">Adresse</p>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    6 Rue Ibn Khaldoun, Mégrine 2033, Tunisie
                  </p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <Phone className="text-accent shrink-0 mt-1" size={20} />
                <div className="space-y-1">
                  <p className="font-medium text-foreground text-sm">Téléphone / Fax</p>
                  <p className="text-sm text-muted-foreground">(+216) 98 44 54 67</p>
                  <p className="text-sm text-muted-foreground">(+216) 74 65 59 55</p>
                  <p className="text-xs text-muted-foreground italic">Fax: 74 655 621</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-accent shrink-0 mt-1" size={20} />
                <div className="space-y-1">
                  <p className="font-medium text-foreground text-sm">Email</p>
                  <a href="mailto:karim.gassara@gcm.tn" className="text-sm text-muted-foreground hover:text-accent block transition-colors">karim.gassara@gcm.tn</a>
                  <a href="mailto:be@gcm.tn" className="text-sm text-muted-foreground hover:text-accent block transition-colors">be@gcm.tn</a>
                </div>
              </div>
            </div>

            {/* Map embed */}
            <div className="glass-card overflow-hidden h-64 relative group">
              <iframe
                title="Localisation GCM Tunisia"
                src="https://maps.google.com/maps?q=6%20Rue%20Ibn%20Khaldoun,%20M%C3%A9grine%202033,%20Tunisie&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 pointer-events-none group-hover:bg-transparent transition-colors duration-300" />
              <a 
                href="https://maps.app.goo.gl/PnfLyiPqRj2RSBLv9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-background text-foreground px-4 py-2 rounded-full shadow-lg text-xs font-semibold hover:bg-accent hover:text-accent-foreground transition-all"
              >
                Ouvrir dans Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
