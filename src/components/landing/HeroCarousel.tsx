import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const SLIDES = [
  {
    image: "/hero-1.jpg",
    eyebrow: "Treinos · Provas · Comunidade",
    title: ["Corra com a", "energia da nossa rua."],
    subtitle:
      "Somos a equipe Simões Filho Run. Treinamos juntos, celebramos cada quilômetro e cruzamos linhas de chegada lado a lado.",
  },
  {
    image: "/hero-2.jpg",
    eyebrow: "Bora treinar?",
    title: ["O ritmo certo", "se acha em grupo."],
    subtitle:
      "Saídas semanais, planilhas para todos os níveis e gente que torce de verdade pelo seu próximo PR.",
  },
  {
    image: "/hero-3.jpg",
    eyebrow: "Calendário 2026",
    title: ["Próximas largadas", "te esperam."],
    subtitle:
      "5K, 10K, meia maratona — escolha o seu desafio e a gente atravessa contigo.",
  },
  {
    image: "/hero-4.jpg",
    eyebrow: "Família que corre junto",
    title: ["Mais que uma equipe.", "Uma turma."],
    subtitle:
      "Aniversários no km, pós-treino com pão de queijo e um grupo no WhatsApp que não dorme.",
  },
  {
    image: "/hero-5.jpg",
    eyebrow: "Simões Filho · Bahia",
    title: ["A cidade é nossa", "pista oficial."],
    subtitle:
      "Da orla ao centro, treinos em cenários incríveis com a galera que faz a diferença.",
  },
];

export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const id = window.setInterval(() => emblaApi.scrollNext(), 6000);
    return () => window.clearInterval(id);
  }, [emblaApi]);

  return (
    <section
      id="top"
      className="relative w-full h-[100svh] min-h-[640px] max-h-[920px] overflow-hidden bg-foreground text-background"
    >
      <div className="absolute inset-0" ref={emblaRef}>
        <div className="flex h-full">
          {SLIDES.map((slide, idx) => (
            <div key={idx} className="relative h-full min-w-0 flex-[0_0_100%]">
              <img
                src={slide.image}
                alt={slide.title.join(" ")}
                className="absolute inset-0 size-full object-cover"
                loading={idx === 0 ? "eager" : "lazy"}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, hsl(220 35% 7% / 0.30) 0%, hsl(220 35% 7% / 0.45) 50%, hsl(220 35% 7% / 0.85) 100%)",
                }}
              />
              <div
                className="absolute inset-0 mix-blend-multiply"
                style={{
                  background:
                    "linear-gradient(115deg, hsl(218 60% 10% / 0.55) 0%, hsl(22 95% 30% / 0.18) 60%, hsl(210 92% 25% / 0.18) 100%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end pb-20 sm:pb-28 md:pb-32">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-3 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold mb-5">
              <span className="size-1.5 rounded-full bg-secondary animate-pulse" />
              {SLIDES[selectedIndex].eyebrow}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight">
              <span className="block">{SLIDES[selectedIndex].title[0]}</span>
              <span className="block text-gradient-brand">
                {SLIDES[selectedIndex].title[1]}
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg md:text-xl text-white/85 leading-relaxed">
              {SLIDES[selectedIndex].subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-12 px-6 text-base gap-2 shadow-lg"
                data-testid="button-hero-primary"
              >
                <a href="#evento">
                  Ver próximo desafio
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-6 text-base font-semibold border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                data-testid="button-hero-secondary"
              >
                <a href="#historia">Conheça a equipe</a>
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" />
                <span>Simões Filho · Bahia</span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-white/20" />
              <div className="hidden sm:flex items-center gap-2">
                <span className="font-display font-bold text-white text-base">
                  +180
                </span>
                <span>corredores ativos</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute right-4 sm:right-8 bottom-20 sm:bottom-28 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={scrollPrev}
          className="size-11 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition flex items-center justify-center"
          aria-label="Slide anterior"
          data-testid="button-hero-prev"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          className="size-11 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition flex items-center justify-center"
          aria-label="Próximo slide"
          data-testid="button-hero-next"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="absolute left-4 sm:left-8 bottom-6 sm:bottom-10 z-20 flex items-center gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollTo(idx)}
            className="group relative h-1.5 overflow-hidden rounded-full bg-white/25 transition-all"
            style={{ width: idx === selectedIndex ? 36 : 18 }}
            aria-label={`Ir para slide ${idx + 1}`}
            data-testid={`button-hero-dot-${idx}`}
          >
            <span
              className={`absolute inset-0 origin-left bg-primary transition-transform duration-[6000ms] ease-linear ${
                idx === selectedIndex ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
