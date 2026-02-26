import { ExternalLink, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { revealScale, revealUp, staggerSoft } from "../animation";
import { facebookPage, facebookTimelineEmbedUrl } from "../data/facebook";

const productFamilies = [
  {
    title: "Complements naturels",
    description:
      "Formules naturelles pour soutenir le bien-etre au quotidien.",
  },
  {
    title: "Cosmetiques premium",
    description:
      "Soins beaute d'origine naturelle inspires des ressources locales.",
  },
  {
    title: "Kezya Beauty",
    description: "Une gamme beaute complete pour la routine de tous les jours.",
  },
];

export function Products() {
  return (
    <section id="produits" className="relative py-16 sm:py-20 lg:py-24 bg-[#0A0A0A]">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#10B981] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 text-[#D4AF37] px-4 py-2 rounded-full mb-4">
            <span className="tracking-wide">Nos Produits</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#FFF8E7] mb-6">
            Nos gammes de produits
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#FFF8E7]/70 max-w-3xl mx-auto">
            Decouvrez nos selections sante et beaute, ainsi que les dernieres
            photos et actualites.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-8 sm:gap-10 items-start">
          <motion.div
            variants={staggerSoft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-5 sm:space-y-6"
          >
            {productFamilies.map((item) => (
              <motion.article
                key={item.title}
                variants={revealUp}
                whileHover={{ y: -6, scale: 1.01 }}
                className="bg-[#FFF8E7] rounded-2xl p-5 sm:p-7 border border-[#D4AF37]/20"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl text-[#0A0A0A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#0A0A0A]/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#D4AF37]/20 text-[#0A0A0A] flex items-center justify-center flex-shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                </div>
              </motion.article>
            ))}

            <motion.a
              variants={revealUp}
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href={facebookPage.url}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all"
            >
              <span>Voir toutes les publications</span>
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </motion.div>

          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -4 }}
            className="bg-[#FFF8E7] rounded-2xl p-3 sm:p-4 md:p-6 shadow-2xl border border-[#D4AF37]/20"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-lg sm:text-xl text-[#0A0A0A]">
                Photos et actualites
              </h3>
              <a
                href={facebookPage.legacyPageUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs sm:text-sm text-[#059669] hover:underline"
              >
                Voir la page
              </a>
            </div>
            <iframe
              src={facebookTimelineEmbedUrl}
              title="Flux d'actualites Kenature Madagascar"
              className="w-full h-[430px] sm:h-[560px] lg:h-[760px] rounded-xl border-0"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
            <p className="text-xs text-[#0A0A0A]/60 mt-3">
              Mise a jour: {facebookPage.lastSyncedAt}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

