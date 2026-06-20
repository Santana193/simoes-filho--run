import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import logo from "/logo.png";

const NAV_LINKS = [
  { label: "História", href: "#historia" },
  { label: "Evento", href: "#evento" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

const WHATSAPP_URL = "https://chat.whatsapp.com/";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-3 group"
            aria-label="Simões Filho Run — voltar ao topo"
            data-testid="link-logo"
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-secondary/30 via-primary/30 to-accent/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              <img
                src={logo}
                alt="Simões Filho Run"
                className="relative h-10 sm:h-12 w-auto object-contain"
              />
            </div>
            <span className="hidden xl:flex flex-col leading-tight">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-semibold">
                Equipe de Corrida
              </span>
              <span className="text-sm font-semibold text-foreground">
                Simões Filho · Bahia
              </span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors group"
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
                <span className="absolute left-4 right-4 -bottom-0.5 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              size="default"
              className="hidden sm:inline-flex bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold gap-2 shadow-sm"
              data-testid="button-header-whatsapp"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp className="size-4" />
                Grupo WhatsApp
              </a>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center size-11 rounded-xl border border-border bg-background/80 hover-elevate active-elevate-2"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-base font-semibold text-foreground hover-elevate active-elevate-2"
                  data-testid={`link-mobilenav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
              <Button
                asChild
                className="mt-2 w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold gap-2"
                data-testid="button-mobile-whatsapp"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp className="size-4" />
                  Entrar no Grupo WhatsApp
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
