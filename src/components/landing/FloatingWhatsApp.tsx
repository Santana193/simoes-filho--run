import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_URL = "https://chat.whatsapp.com/";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 320);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Entrar no grupo do WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="fixed z-[60] bottom-5 right-5 sm:bottom-8 sm:right-8 group flex items-center gap-3"
          data-testid="link-floating-whatsapp"
        >
          <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-foreground text-background pl-4 pr-5 py-2.5 text-sm font-bold shadow-xl translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
            Bora correr com a gente
          </span>
          <span className="relative flex items-center justify-center size-14 sm:size-16 rounded-full bg-secondary text-secondary-foreground shadow-2xl animate-whatsapp-pulse">
            <FaWhatsapp className="size-7 sm:size-8" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
