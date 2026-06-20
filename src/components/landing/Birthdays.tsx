import { motion } from "framer-motion";
import { Cake, PartyPopper } from "lucide-react";

const BIRTHDAYS = [
  { name: "Camila Andrade", day: "03", initials: "CA", photo: "/birthday-1.png" },
  { name: "Rafael Souza", day: "07", initials: "RS", photo: "/birthday-2.png" },
  { name: "Joana Vieira", day: "11", initials: "JV", photo: "/birthday-3.png" },
  { name: "Antônio Lima", day: "14", initials: "AL", photo: "/birthday-4.png" },
  { name: "Patrícia Mendes", day: "18", initials: "PM", photo: "/birthday-5.png" },
  { name: "Bruno Carvalho", day: "21", initials: "BC", photo: "/birthday-6.png" },
  { name: "Larissa Nogueira", day: "25", initials: "LN", photo: "/birthday-7.png" },
  { name: "Diego Ferreira", day: "29", initials: "DF", photo: "/birthday-8.png" },
];

const MONTH = "Maio";

export function Birthdays() {
  return (
    <section
      className="relative py-20 sm:py-28 lg:py-32 bg-foreground text-background overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, hsl(var(--primary)) 0, transparent 40%), radial-gradient(circle at 80% 80%, hsl(var(--accent)) 0, transparent 40%), radial-gradient(circle at 50% 50%, hsl(var(--secondary)) 0, transparent 40%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur text-background px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">
              <PartyPopper className="size-3.5 text-primary" />
              Aniversariantes do Mês
            </span>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
              <span className="block">Mais um ano,</span>
              <span className="block text-gradient-brand">muitos km à frente.</span>
            </h2>
            <p className="mt-5 text-lg text-background/75 leading-relaxed">
              Em {MONTH.toLowerCase()} a equipe celebra essa galera no km da
              hora. Manda o parabéns no grupo e prepara o pão de queijo
              pós-treino.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 backdrop-blur px-5 py-4">
            <div className="size-12 rounded-xl bg-primary/15 flex items-center justify-center">
              <Cake className="size-5 text-primary" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-background/60">
                Mês de
              </div>
              <div className="font-display text-2xl font-extrabold text-background">
                {MONTH} · 2026
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {BIRTHDAYS.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.04 * i, ease: "easeOut" }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur p-4 sm:p-5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300"
              data-testid={`card-birthday-${i + 1}`}
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-secondary via-primary to-accent opacity-70 blur-[2px] group-hover:opacity-100 transition-opacity" />
                  <div className="relative size-14 sm:size-16 rounded-full overflow-hidden border-2 border-background bg-muted">
                    <img
                      src={person.photo}
                      alt={person.name}
                      className="size-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-display font-bold text-background text-sm sm:text-base leading-tight truncate">
                    {person.name}
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-2xl sm:text-3xl text-primary leading-none">
                      {person.day}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-background/60">
                      / {MONTH.slice(0, 3)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
