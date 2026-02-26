import { ExternalLink, MessageCircle, MessageSquareQuote } from "lucide-react";
import { motion } from "motion/react";
import { revealUp, staggerSoft } from "../animation";
import { facebookPage } from "../data/facebook";

const highlights = [
  "Votre partenaire sante et beaute naturelle",
  "Complements naturels et cosmetiques premium",
  "Kezya Beauty disponible en commande rapide",
];

const trustSignals = [
  {
    title: "Avis publics",
    description: "Retrouvez les retours clients directement sur notre page Facebook.",
  },
  {
    title: "Infos avant validation",
    description: "Delais, zones de livraison et modalites de commande confirmes en conversation.",
  },
  {
    title: "Suivi actif",
    description: "Page mise a jour regulierement: produits, disponibilites et actualites.",
  },
];

export function Testimonials() {
  return (
    <section
      id="temoignages"
      className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#FFF8E7] to-[#FFF8E7]/50"
    >
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#10B981]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-none sm:max-w-7xl mx-0 sm:mx-auto px-0 sm:px-6 lg:px-8">
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#059669] px-4 py-2 rounded-full mb-4">
            <span className="tracking-wide">Avis et Communaute</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#0A0A0A] mb-6">
            Ils nous font confiance
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#0A0A0A]/70 max-w-3xl mx-auto">
            Decouvrez les retours clients et suivez les recommandations de la
            communaute.
          </p>
        </motion.div>

        <motion.div
          variants={staggerSoft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12"
        >
          {highlights.map((text) => (
            <motion.article
              key={text}
              variants={revealUp}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-shadow relative"
            >
              <div className="absolute -top-4 left-8 w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center">
                <MessageSquareQuote className="w-6 h-6 text-[#0A0A0A]" />
              </div>
              <p className="text-[#0A0A0A]/80 mt-5 leading-relaxed">{text}</p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          variants={staggerSoft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center mb-10 sm:mb-12"
        >
          <motion.div variants={revealUp} whileHover={{ y: -4 }}>
            <div className="text-3xl sm:text-4xl text-[#D4AF37] mb-2">
              {facebookPage.followers}
            </div>
            <div className="text-[#0A0A0A]/70">Abonnes</div>
          </motion.div>
          <motion.div variants={revealUp} whileHover={{ y: -4 }}>
            <div className="text-3xl sm:text-4xl text-[#D4AF37] mb-2">
              {facebookPage.talkingAbout}
            </div>
            <div className="text-[#0A0A0A]/70">Communaute</div>
          </motion.div>
          <motion.div variants={revealUp} whileHover={{ y: -4 }}>
            <div className="text-3xl sm:text-4xl text-[#D4AF37] mb-2">Live</div>
            <div className="text-[#0A0A0A]/70">Avis</div>
          </motion.div>
          <motion.div variants={revealUp} whileHover={{ y: -4 }}>
            <div className="text-3xl sm:text-4xl text-[#D4AF37] mb-2">
              {facebookPage.likes}
            </div>
            <div className="text-[#0A0A0A]/70">J&apos;aime</div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerSoft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12"
        >
          {trustSignals.map((item) => (
            <motion.article
              key={item.title}
              variants={revealUp}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-[#0A0A0A]/10 bg-white p-5 sm:p-6"
            >
              <h3 className="text-[#0A0A0A] mb-2">{item.title}</h3>
              <p className="text-sm sm:text-base text-[#0A0A0A]/70 leading-relaxed">
                {item.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="text-center flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            href={facebookPage.reviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-[#D4AF37]/40 transition-all"
          >
            <span>Voir tous les avis clients</span>
            <ExternalLink className="w-5 h-5" />
          </motion.a>
          <motion.a
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            href={facebookPage.messengerUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border-2 border-[#0A0A0A]/20 text-[#0A0A0A] px-8 py-4 rounded-full hover:border-[#10B981] hover:text-[#10B981] transition-colors"
          >
            <span>Commander maintenant</span>
            <MessageCircle className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
