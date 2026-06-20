import { motion } from "framer-motion";
import { Images, ArrowUpRight } from "lucide-react";

const ALBUMS = [
  {
    title: "Corrida da Emancipação",
    subtitle: "Edição 2025 · 7ª edição",
    cover: "/gallery-1.jpg",
    photos: 142,
    accent: "bg-primary text-primary-foreground",
  },
  {
    title: "Treino Festivo de Junho",
    subtitle: "Arraiá da SFR · 22.06.2025",
    cover: "/gallery-2.jpg",
    photos: 86,
    accent: "bg-secondary text-secondary-foreground",
  },
  {
    title: "Travessia da Lagoa",
    subtitle: "Lauro de Freitas · 09.2025",
    cover: "/gallery-3.jpg",
    photos: 108,
    accent: "bg-accent text-accent-foreground",
  },
  {
    title: "Run da Independência",
    subtitle: "07 de Setembro · 2025",
    cover: "/gallery-4.jpg",
    photos: 97,
    accent: "bg-foreground text-background",
  },
];

export function Gallery() {
  return (
    <section
      id="galeria"
      className="relative py-20 sm:py-28 lg:py-32 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]">
              <Images className="size-3.5" />
              Galeria de Álbuns
            </span>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
              Cada largada vira <span className="text-primary">memória.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Os melhores momentos da equipe — fotos da galera, da chegada,
              da festa pós-prova. Escolhe um álbum e revive.
            </p>
          </div>

          <a
            href="#contato"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors"
            data-testid="link-gallery-all"
          >
            Ver todos os álbuns
            <ArrowUpRight className="size-4" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ALBUMS.map((album, i) => (
            <motion.a
              key={album.title}
              href="#contato"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.05 * i, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-3xl border border-card-border bg-card shadow-sm hover:shadow-xl transition-all duration-500 aspect-[4/5] ${
                i === 0 ? "lg:col-span-2 lg:aspect-[8/5]" : ""
              }`}
              data-testid={`card-album-${i + 1}`}
            >
              <img
                src={album.cover}
                alt={album.title}
                className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                loading="lazy"
              />

              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(180deg, hsl(220 35% 7% / 0.05) 0%, hsl(220 35% 7% / 0.30) 50%, hsl(220 35% 7% / 0.92) 100%)",
                }}
              />

              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-multiply"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(22 95% 30% / 0.55) 0%, hsl(210 92% 25% / 0.45) 100%)",
                }}
              />

              <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full ${album.accent} px-2.5 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold shadow-md`}
                >
                  <Images className="size-3" />
                  {album.photos} fotos
                </span>
              </div>

              <div className="absolute top-4 right-4 sm:top-5 sm:right-5">
                <div className="size-10 rounded-full bg-background/15 backdrop-blur border border-white/30 flex items-center justify-center text-background opacity-0 group-hover:opacity-100 group-hover:rotate-0 -rotate-45 transition-all duration-500">
                  <ArrowUpRight className="size-5" />
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-background">
                <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-background/75 mb-2">
                  {album.subtitle}
                </div>
                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight">
                  {album.title}
                </h3>
                <div className="mt-3 h-0.5 w-10 rounded-full bg-primary transition-all duration-500 group-hover:w-20" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
