import { Facebook, MapPin, MessageCircle, Send } from "lucide-react";
import { motion } from "motion/react";
import { type FormEvent, useState } from "react";
import { revealScale, revealUp, staggerSoft } from "../animation";
import { facebookPage } from "../data/facebook";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage("");
    setStatusType(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!fullName || !email || !message) {
      setStatusType("error");
      setStatusMessage("Merci de remplir tous les champs avant l'envoi.");
      setIsSubmitting(false);
      return;
    }

    const formattedMessage = [
      "Nouveau message depuis le site Kenature",
      `Nom: ${fullName}`,
      `Email: ${email}`,
      "Message:",
      message,
    ].join("\n");

    const messengerUrl = `${facebookPage.messengerUrl}?ref=${encodeURIComponent(formattedMessage)}`;
    const openedWindow = window.open(messengerUrl, "_blank", "noopener,noreferrer");

    if (!openedWindow) {
      window.location.href = messengerUrl;
    }

    event.currentTarget.reset();
    setStatusType("success");
    setStatusMessage("Merci. La conversation Messenger a ete ouverte.");
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 lg:py-24 bg-[#0A0A0A]">
      <div className="max-w-none sm:max-w-7xl mx-0 sm:mx-auto px-0 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            variants={staggerSoft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={revealUp} className="inline-flex items-center gap-2 bg-[#D4AF37]/10 text-[#D4AF37] px-4 py-2 rounded-full mb-6">
              <span className="tracking-wide">Contactez-nous</span>
            </motion.div>

            <motion.h2 variants={revealUp} className="text-3xl sm:text-4xl md:text-5xl text-[#FFF8E7] mb-6">
              Restons en contact
            </motion.h2>

            <motion.p variants={revealUp} className="text-base sm:text-lg text-[#FFF8E7]/70 mb-8">
              Pour une commande rapide, ecrivez-nous directement sur Messenger.
            </motion.p>

            <motion.div variants={staggerSoft} className="space-y-6 mb-10 sm:mb-12">
              <motion.div variants={revealUp} whileHover={{ x: 4 }} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Facebook className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-[#FFF8E7] mb-1">Page officielle</div>
                  <a
                    href={facebookPage.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#D4AF37] hover:underline"
                  >
                    Acceder a notre page
                  </a>
                </div>
              </motion.div>

              <motion.div variants={revealUp} whileHover={{ x: 4 }} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#10B981]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <div className="text-[#FFF8E7] mb-1">Messenger</div>
                  <a
                    href={facebookPage.messengerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#10B981] hover:underline"
                  >
                    Ouvrir la conversation
                  </a>
                </div>
              </motion.div>

              <motion.div variants={revealUp} whileHover={{ x: 4 }} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-[#FFF8E7] mb-1">Localisation</div>
                  <p className="text-[#FFF8E7]/70">{facebookPage.location}</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div variants={revealUp}>
              <h3 className="text-[#FFF8E7] mb-4">Nous suivre</h3>
              <motion.a
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={facebookPage.url}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 bg-[#D4AF37]/10 rounded-full inline-flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ y: -4 }}
            className="bg-[#FFF8E7] rounded-3xl p-6 sm:p-8 md:p-10"
          >
            <h3 className="text-xl sm:text-2xl text-[#0A0A0A] mb-6">
              Envoyez-nous un message
            </h3>

            <form className="space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-[#0A0A0A] mb-2">
                  Nom complet
                </label>
                <input
                  name="name"
                  type="text"
                  id="name"
                  placeholder="Votre nom"
                  autoComplete="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#0A0A0A]/10 focus:border-[#10B981] focus:outline-none transition-colors bg-white"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[#0A0A0A] mb-2">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  id="email"
                  placeholder="votre@email.com"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#0A0A0A]/10 focus:border-[#10B981] focus:outline-none transition-colors bg-white"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[#0A0A0A] mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  placeholder="Votre message..."
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#0A0A0A]/10 focus:border-[#10B981] focus:outline-none transition-colors resize-none bg-white"
                />
              </div>

              <motion.button
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-8 py-4 rounded-xl hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all"
              >
                <span>{isSubmitting ? "Envoi en cours..." : "Envoyer le message"}</span>
                <Send className="w-5 h-5" />
              </motion.button>

              {statusType && (
                <p
                  role="status"
                  aria-live="polite"
                  className={
                    statusType === "success" ? "text-[#059669] text-sm" : "text-[#B91C1C] text-sm"
                  }
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
