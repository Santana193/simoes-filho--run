import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaStrava } from "react-icons/fa";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_URL = "https://chat.whatsapp.com/";

export function CommunityCTA() {
  return (
    <section
      id="contato"
      className="relative py-20 sm:py-28 lg:py-32 bg-background overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-card-border shadow-xl"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, hsl(142 62% 38%) 0%, hsl(142 62% 30%) 50%, hsl(218 50% 18%) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-30 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, hsl(var(--primary)) 0, transparent 35%), radial-gradient(circle at 90% 80%, hsl(var(--accent)) 0, transparent 40%)",
            }}
          />
          <div className="absolute inset-0 bg-grid-soft opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

          <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-14 p-8 sm:p-12 lg:p-16 text-background">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">
                <FaWhatsapp className="size-3.5 text-background" />
                Bora correr junto?
              </span>
              <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.02] tracking-tight">
                Entra no nosso grupo do WhatsApp.
              </h2>
              <p className="mt-5 text-lg text-background/85 leading-relaxed max-w-xl">
                É lá que combinamos os treinos, marcamos as caravanas pras
                provas e celebramos cada conquista. Sem compromisso, sem
                taxa, só gente boa que ama correr.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90 font-bold h-12 px-6 text-base shadow-lg gap-2"
                  data-testid="button-cta-whatsapp"
                >
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp className="size-5 text-secondary" />
                    Entrar no Grupo
                  </a>
                </Button>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 h-12 rounded-md border border-white/30 text-background font-bold text-base hover:bg-white/10 transition-colors"
                  data-testid="link-cta-instagram"
                >
                  <FaInstagram className="size-5" />
                  @simoesfilhorun
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <ContactRow
                icon={<MapPin className="size-5" />}
                label="Ponto de encontro"
                value="Praça da Bandeira, Centro · Simões Filho/BA"
              />
              <ContactRow
                icon={<Phone className="size-5" />}
                label="WhatsApp da diretoria"
                value="(71) 9 9999-0000"
              />
              <ContactRow
                icon={<Mail className="size-5" />}
                label="E-mail"
                value="contato@simoesfilhorun.com.br"
              />
              <ContactRow
                icon={<FaStrava className="size-5" />}
                label="Strava do clube"
                value="Simões Filho Run"
              />

              <div className="pt-4 mt-4 border-t border-white/15">
                <div className="text-[11px] uppercase tracking-[0.22em] font-bold text-background/70 mb-3">
                  Treinos da semana
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { day: "TER", time: "5h30" },
                    { day: "QUI", time: "5h30" },
                    { day: "SÁB", time: "6h00" },
                  ].map((t) => (
                    <div
                      key={t.day}
                      className="rounded-xl bg-white/10 backdrop-blur border border-white/15 px-3 py-3 text-center"
                    >
                      <div className="font-display text-2xl font-extrabold text-background">
                        {t.day}
                      </div>
                      <div className="text-xs font-semibold text-background/75 mt-0.5">
                        {t.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white/8 backdrop-blur border border-white/10 px-4 py-3.5 hover:bg-white/12 transition-colors">
      <div className="size-10 rounded-xl bg-white/10 flex items-center justify-center text-background shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-background/65">
          {label}
        </div>
        <div className="font-semibold text-background text-base mt-0.5 truncate">
          {value}
        </div>
      </div>
    </div>
  );
}
