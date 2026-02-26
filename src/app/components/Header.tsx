import { Facebook, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { facebookPage } from "../data/facebook";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#D4AF37]/20">
      <div className="max-w-none sm:max-w-7xl mx-0 sm:mx-auto px-0 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-2 min-w-0"
          >
            <motion.div
              whileHover={{ rotate: 4, scale: 1.04 }}
              className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center flex-shrink-0"
            >
              <span className="text-[#0A0A0A] font-bold text-xl">K</span>
            </motion.div>
            <div className="min-w-0">
              <p className="text-[#FFF8E7] tracking-wide truncate">KENATURE</p>
              <p className="text-[#D4AF37] text-xs tracking-widest truncate">
                MADAGASCAR
              </p>
            </div>
          </motion.div>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <a href="#accueil" className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors">
              Accueil
            </a>
            <a href="#apropos" className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors">
              A propos
            </a>
            <a href="#produits" className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors">
              Produits
            </a>
            <a href="#temoignages" className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors">
              Avis
            </a>
            <a href="#contact" className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors">
              Contact
            </a>
          </nav>

          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            href={facebookPage.url}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all"
          >
            <Facebook className="w-4 h-4" />
            <span>Nous suivre</span>
          </motion.a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#FFF8E7] hover:text-[#D4AF37]"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu-nav"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="md:hidden border-t border-[#D4AF37]/20 overflow-hidden"
            >
              <motion.nav
                id="mobile-menu-nav"
                initial={{ y: -8 }}
                animate={{ y: 0 }}
                exit={{ y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4 py-4"
              >
                <a
                  href="#accueil"
                  className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Accueil
                </a>
                <a
                  href="#apropos"
                  className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  A propos
                </a>
                <a
                  href="#produits"
                  className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Produits
                </a>
                <a
                  href="#temoignages"
                  className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Avis
                </a>
                <a
                  href="#contact"
                  className="text-[#FFF8E7] hover:text-[#D4AF37] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </a>
                <a
                  href={facebookPage.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-6 py-2.5 rounded-full mt-2"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Nous suivre</span>
                </a>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
