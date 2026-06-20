import { motion } from "framer-motion";
import { Calendar, MapPin, Mountain, Route, Timer, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const RACE = {
  image: "/race-cover.jpg",
  day: "23",
  month: "MAI",
  year: "2026",
  weekday: "Sábado",
  title: "Corrida da Emancipação",
  subtitle: "8ª Edição · Equipe Simões Filho Run",
  location: "Praça da Bandeira, Centro · Simões Filho/BA",
  time: "Largada às 5h30",
  description:
    "A nossa prova mais tradicional do ano. Percurso pela cidade, hidratação a cada 2 km, kit completo e aquela festa de chegada que ninguém perde. Vagas limitadas — garanta a sua.",
  chips: [
    { icon: Route, label: "5K · 10K · 21K" },
    { icon: Mountain, label: "Asfalto · Plano" },
    { icon: Users, label: "Caravana SFR" },
    { icon: Timer, label: "Cronometragem oficial" },
  ],
};

const WHATSAPP_URL = "https://chat.whatsapp.com/";

export function NextRace() {
  return (
    <section
      id="evento"
      className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-muted/40 via-background to-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 text-secondary px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">
            <span className="size-1.5 rounded-full bg-secondary" />
            Próximo Desafio
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
            Marca essa data <span className="text-primary">no calendário.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            A próxima largada da equipe está chegando. Treinamos juntos pra
            essa — vem com a gente.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-3xl border border-card-border bg-card shadow-xl"
        >
          <div className="grid lg:grid-cols-12 min-h-[520px]">
            <div className="relative lg:col-span-6 min-h-[280px] lg:min-h-0 overflow-hidden">
              <img
                src={RACE.image}
                alt={RACE.title}
                className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(218 60% 10% / 0.55) 0%, hsl(22 95% 30% / 0.25) 100%)",
                }}
              />

              <div className="absolute top-5 left-5 sm:top-7 sm:left-7">
                <div className="flex flex-col items-center justify-center size-24 sm:size-28 rounded-2xl bg-background text-foreground shadow-2xl border-4 border-background">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary">
                    {RACE.month}
                  </span>
                  <span className="font-display text-4xl sm:text-5xl font-extrabold leading-none">
                    {RACE.day}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-muted-foreground mt-1">
                    {RACE.year}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-background/95 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-foreground shadow">
                  <Calendar className="size-3.5 text-primary" />
                  {RACE.weekday} · {RACE.time}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] font-bold text-muted-foreground">
                  {RACE.subtitle}
                </p>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05]">
                  {RACE.title}
                </h3>
                <div className="mt-4 flex items-start gap-2 text-muted-foreground">
                  <MapPin className="size-4 mt-1 shrink-0 text-secondary" />
                  <span className="text-base">{RACE.location}</span>
                </div>
                <p className="mt-5 text-base text-muted-foreground leading-relaxed">
                  {RACE.description}
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-2.5">
                  {RACE.chips.map((chip) => {
                    const Icon = chip.icon;
                    return (
                      <li
                        key={chip.label}
                        className="flex items-center gap-2 rounded-xl bg-muted/60 border border-border px-3 py-2.5 text-xs sm:text-sm font-semibold text-foreground"
                      >
                        <Icon className="size-4 text-primary shrink-0" />
                        <span className="truncate">{chip.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2 border-t border-border">
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-[0.18em] font-bold text-muted-foreground">
                    Lote 2 — encerra em
                  </div>
                  <div className="font-display text-2xl font-extrabold text-foreground">
                    14 dias
                  </div>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-12 px-7 text-base shadow-md w-full sm:w-auto"
                  data-testid="button-race-register"
                >
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Inscrever-se agora
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
