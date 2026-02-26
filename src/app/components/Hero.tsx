import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { staggerSoft } from "../animation";
import { facebookPage } from "../data/facebook";

const heroImageBaseUrl =
  "https://images.unsplash.com/photo-1570742544137-3a469196c32b?auto=format&fit=crop&crop=entropy&cs=tinysrgb";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const bgScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.08]);

  return (
    <section
      id="accueil"
      className="relative min-h-[92svh] sm:min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <motion.img
          style={{ scale: prefersReducedMotion ? 1 : bgScale }}
          src={`${heroImageBaseUrl}&w=1280&q=70`}
          srcSet={[
            `${heroImageBaseUrl}&w=640&q=60 640w`,
            `${heroImageBaseUrl}&w=960&q=65 960w`,
            `${heroImageBaseUrl}&w=1280&q=70 1280w`,
            `${heroImageBaseUrl}&w=1600&q=72 1600w`,
          ].join(", ")}
          sizes="100vw"
          alt="Paysage de Madagascar"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/70 to-[#0A0A0A]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10B981]/10 to-transparent" />
      </div>

      <motion.div
        variants={staggerSoft}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-none sm:max-w-7xl mx-0 sm:mx-auto px-0 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-32 sm:pb-24 text-center"
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
          }}
          className="flex items-center justify-center gap-2 mb-4 sm:mb-6"
        >
          <Sparkles className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#D4AF37] tracking-widest uppercase">
            Produits naturels de Madagascar
          </span>
          <Sparkles className="w-5 h-5 text-[#D4AF37]" />
        </motion.div>

        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 22 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl mb-4 sm:mb-6 text-[#FFF8E7] tracking-tight leading-tight"
        >
          <span className="block">{facebookPage.name.toUpperCase()}</span>
          <span className="block text-3xl sm:text-4xl md:text-6xl text-[#D4AF37]">
            {facebookPage.location}
          </span>
        </motion.h1>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16 },
            show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          className="text-lg sm:text-xl md:text-2xl text-[#FFF8E7]/90 mb-4 max-w-3xl mx-auto leading-relaxed"
        >
          {facebookPage.description[0]}
        </motion.p>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
          }}
          className="text-base sm:text-lg text-[#10B981] mb-7 sm:mb-12 max-w-2xl mx-auto"
        >
          {facebookPage.description[1]}
        </motion.p>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            href="#produits"
            className="w-full sm:w-auto justify-center group inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all"
          >
            <span>Voir les produits</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            href={facebookPage.messengerUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-transparent border-2 border-[#10B981] text-[#10B981] px-8 py-4 rounded-full hover:bg-[#10B981] hover:text-[#0A0A0A] transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Commander sur Messenger</span>
          </motion.a>
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 mt-10 sm:mt-20 max-w-4xl mx-auto"
        >
          <motion.div whileHover={{ y: -4 }} className="text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl text-[#D4AF37] mb-2">
              {facebookPage.followers}
            </div>
            <div className="text-sm sm:text-base text-[#FFF8E7]/80">Abonnes</div>
          </motion.div>
          <motion.div whileHover={{ y: -4 }} className="text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl text-[#D4AF37] mb-2">
              {facebookPage.talkingAbout}
            </div>
            <div className="text-sm sm:text-base text-[#FFF8E7]/80">Communaute</div>
          </motion.div>
          <motion.div whileHover={{ y: -4 }} className="text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl text-[#D4AF37] mb-2">100%</div>
            <div className="text-sm sm:text-base text-[#FFF8E7]/80">Naturel</div>
          </motion.div>
          <motion.div whileHover={{ y: -4 }} className="text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl text-[#D4AF37] mb-2">Live</div>
            <div className="text-sm sm:text-base text-[#FFF8E7]/80">Actualites</div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-[#D4AF37] rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
