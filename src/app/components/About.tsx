import { Award, CheckCircle, Heart, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { revealScale, revealUp, staggerSoft } from "../animation";
import { facebookPage } from "../data/facebook";

export function About() {
  return (
    <section id="apropos" className="relative py-16 sm:py-20 lg:py-24 bg-[#FFF8E7]">
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#10B981]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-none sm:max-w-7xl mx-0 sm:mx-auto px-0 sm:px-6 lg:px-8">
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#10B981]/10 text-[#059669] px-4 py-2 rounded-full mb-4">
            <Leaf className="w-4 h-4" />
            <span className="tracking-wide">A Propos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#0A0A0A] mb-6">
            {facebookPage.name} a {facebookPage.location}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#0A0A0A]/70 max-w-3xl mx-auto">
            Une offre orientee sante et beaute naturelle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center mb-4">
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ y: -4 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/20 to-[#10B981]/20 rounded-3xl blur-xl" />
            <img
              src={facebookPage.profileImage}
              alt={facebookPage.name}
              className="relative rounded-3xl shadow-2xl w-full h-[360px] sm:h-[500px] object-cover"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              viewport={{ once: true }}
              className="hidden sm:flex absolute -bottom-6 -right-6 w-44 h-44 bg-[#D4AF37] rounded-full items-center justify-center shadow-xl"
            >
              <div className="text-center text-[#0A0A0A]">
                <div className="text-4xl mb-1">{facebookPage.followers}</div>
                <div className="text-sm">Abonnes</div>
                <div className="text-sm">Communaute</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerSoft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p variants={revealUp} className="text-base sm:text-lg text-[#0A0A0A]/80 mb-6 leading-relaxed">
              {facebookPage.description[0]}. {facebookPage.description[1]}.
            </motion.p>
            <motion.p variants={revealUp} className="text-base sm:text-lg text-[#0A0A0A]/80 mb-8 leading-relaxed">
              {facebookPage.description[2]}. Nous mettons en avant nos
              produits, nos actualites et les retours de nos clients.
            </motion.p>

            <motion.div variants={staggerSoft} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div variants={revealUp} whileHover={{ y: -4 }} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-[#059669]" />
                </div>
                <div>
                  <h4 className="text-[#0A0A0A] mb-1">Communaute active</h4>
                  <p className="text-sm text-[#0A0A0A]/60">
                    {facebookPage.talkingAbout} personnes en parlent
                  </p>
                </div>
              </motion.div>

              <motion.div variants={revealUp} whileHover={{ y: -4 }} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="text-[#0A0A0A] mb-1">Qualite premium</h4>
                  <p className="text-sm text-[#0A0A0A]/60">
                    Cosmetiques et complements naturels
                  </p>
                </div>
              </motion.div>

              <motion.div variants={revealUp} whileHover={{ y: -4 }} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-5 h-5 text-[#059669]" />
                </div>
                <div>
                  <h4 className="text-[#0A0A0A] mb-1">Naturel</h4>
                  <p className="text-sm text-[#0A0A0A]/60">
                    Sante et beaute d'origine naturelle
                  </p>
                </div>
              </motion.div>

              <motion.div variants={revealUp} whileHover={{ y: -4 }} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="text-[#0A0A0A] mb-1">Kezya Beauty</h4>
                  <p className="text-sm text-[#0A0A0A]/60">
                    Disponible dans nos selections
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
