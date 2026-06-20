import { motion } from "framer-motion";
import { Sunrise, Users, Trophy, HeartHandshake } from "lucide-react";

const STATS = [
  { value: "8", label: "Anos de estrada" },
  { value: "180+", label: "Corredores ativos" },
  { value: "42", label: "Provas em 2025" },
  { value: "3x", label: "Treinos por semana" },
];

const PILLARS = [
  {
    icon: Sunrise,
    title: "Treinos de verdade",
    text: "Pelotões para todos os ritmos, do primeiro 3K ao próximo sub-50 nos 10K.",
  },
  {
    icon: Users,
    title: "Comunidade primeiro",
    text: "Aqui ninguém fica para trás. A galera do fim espera, comemora e abraça.",
  },
  {
    icon: Trophy,
    title: "Provas oficiais",
    text: "Caravanas para corridas em Salvador, Lauro de Freitas e por toda a Bahia.",
  },
  {
    icon: HeartHandshake,
    title: "Causa local",
    text: "Edições solidárias, arrecadações e parcerias com escolas da nossa cidade.",
  },
];

export function About() {
  return (
    <section
      id="historia"
      className="relative py-20 sm:py-28 lg:py-36 bg-background overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-soft opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">
              <span className="size-1.5 rounded-full bg-primary" />
              Nossa história
            </span>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
              Nascemos na <span className="text-secondary">rua</span>,
              crescemos em <span className="text-accent">grupo</span>.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Em 2018, um punhado de amigos resolveu trocar o sofá pela orla
              num sábado de manhã. No mês seguinte já éramos doze. Hoje somos
              centenas — gente de todas as idades, ritmos e histórias, unidas
              pela mesma vontade de calçar o tênis e ir.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              A Simões Filho Run é mais que uma equipe de corrida. É um
              encontro semanal de gente boa, é cerveja gelada depois do
              treino, é mensagem no grupo de madrugada perguntando "quem
              vai amanhã?". É a nossa cidade vestindo o uniforme.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Se você nunca correu, comece com a gente. Se já corre, vem
              conhecer a turma que vai te empurrar pro próximo PR.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-card-border bg-card p-5 sm:p-6 shadow-sm"
                  data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="font-display text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {PILLARS.map((pillar, i) => {
                const Icon = pillar.icon;
                const tones = [
                  "bg-primary/10 text-primary",
                  "bg-secondary/10 text-secondary",
                  "bg-accent/10 text-accent",
                  "bg-chart-4/15 text-chart-4",
                ];
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05 * i }}
                    className="group rounded-2xl border border-card-border bg-card p-5 sm:p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <div
                      className={`inline-flex items-center justify-center size-11 rounded-xl ${tones[i % tones.length]} mb-4`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {pillar.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
