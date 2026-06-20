import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube, FaStrava } from "react-icons/fa";
import logo from "/logo.png";

const WHATSAPP_URL = "https://chat.whatsapp.com/";

const SOCIALS = [
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/" },
  { icon: FaFacebook, label: "Facebook", href: "https://www.facebook.com/" },
  { icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com/" },
  { icon: FaStrava, label: "Strava", href: "https://www.strava.com/" },
  { icon: FaWhatsapp, label: "WhatsApp", href: WHATSAPP_URL },
];

const FOOTER_LINKS = [
  {
    title: "Equipe",
    links: [
      { label: "História", href: "#historia" },
      { label: "Treinadores", href: "#contato" },
      { label: "Como entrar", href: "#contato" },
    ],
  },
  {
    title: "Provas",
    links: [
      { label: "Próximo desafio", href: "#evento" },
      { label: "Caravanas", href: "#contato" },
      { label: "Calendário 2026", href: "#evento" },
    ],
  },
  {
    title: "Comunidade",
    links: [
      { label: "Galeria", href: "#galeria" },
      { label: "Aniversariantes", href: "#" },
      { label: "Strava do clube", href: "https://www.strava.com/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-foreground text-background pt-20 pb-10 overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.5) 25%, hsl(var(--secondary) / 0.5) 50%, hsl(var(--accent) / 0.5) 75%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 group"
              data-testid="link-footer-logo"
            >
              <img
                src={logo}
                alt="Simões Filho Run"
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="mt-5 text-base text-background/70 leading-relaxed max-w-md">
              Equipe de corrida de rua de Simões Filho — Bahia. Treinos,
              provas e gente boa desde 2018.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="size-11 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-background hover:bg-white/15 hover:border-white/25 hover:-translate-y-0.5 transition-all"
                    data-testid={`link-footer-social-${social.label.toLowerCase()}`}
                  >
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <div className="text-[11px] uppercase tracking-[0.22em] font-bold text-background/55">
                  {col.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm font-semibold text-background/85 hover:text-primary transition-colors"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-xs sm:text-sm text-background/55">
            © {new Date().getFullYear()} Simões Filho Run. Feito com suor,
            sol e bom humor — Simões Filho/BA.
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-background/85 hover:text-secondary transition-colors"
            data-testid="link-footer-whatsapp-bottom"
          >
            <FaWhatsapp className="size-4 text-secondary" />
            Bora correr? Entra no grupo
          </a>
        </div>
      </div>
    </footer>
  );
}
