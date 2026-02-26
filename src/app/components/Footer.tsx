import { Facebook, Leaf } from "lucide-react";
import { facebookPage } from "../data/facebook";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A0A0A] border-t border-[#D4AF37]/20 py-10 sm:py-12">
      <div className="max-w-none sm:max-w-7xl mx-0 sm:mx-auto px-0 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-10 sm:mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center">
                <span className="text-[#0A0A0A] font-bold text-xl">K</span>
              </div>
              <div>
                <p className="text-[#FFF8E7] tracking-wide">KENATURE</p>
                <p className="text-[#D4AF37] text-xs tracking-widest">MADAGASCAR</p>
              </div>
            </div>
            <p className="text-[#FFF8E7]/70 mb-4 max-w-md">
              Produits naturels, beaute premium et commande rapide en ligne.
            </p>
            <div className="flex items-center gap-2 text-[#10B981]">
              <Leaf className="w-4 h-4" />
              <span className="text-sm">{facebookPage.followers} abonnes en ligne</span>
            </div>
          </div>

          <div>
            <h3 className="text-[#FFF8E7] mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <a href="#accueil" className="text-[#FFF8E7]/70 hover:text-[#D4AF37] transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#apropos" className="text-[#FFF8E7]/70 hover:text-[#D4AF37] transition-colors">
                  A propos
                </a>
              </li>
              <li>
                <a href="#produits" className="text-[#FFF8E7]/70 hover:text-[#D4AF37] transition-colors">
                  Produits
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#FFF8E7]/70 hover:text-[#D4AF37] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#FFF8E7] mb-4">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={facebookPage.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#FFF8E7]/70 hover:text-[#D4AF37] transition-colors inline-flex items-center gap-2"
                >
                  <Facebook className="w-4 h-4" />
                  Page officielle
                </a>
              </li>
              <li>
                <a
                  href={facebookPage.reviewsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#FFF8E7]/70 hover:text-[#D4AF37] transition-colors"
                >
                  Avis clients
                </a>
              </li>
              <li>
                <a
                  href={facebookPage.messengerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#FFF8E7]/70 hover:text-[#D4AF37] transition-colors"
                >
                  Commande rapide
                </a>
              </li>
              <li className="text-[#FFF8E7]/50 text-sm">
                Mise a jour: {facebookPage.lastSyncedAt}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#D4AF37]/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#FFF8E7]/60 text-sm text-center md:text-left">
            (c) {currentYear} {facebookPage.name}. Tous droits reserves.
          </p>
          <p className="text-[#10B981] text-sm text-center md:text-right">
            Produits naturels de Madagascar
          </p>
        </div>
      </div>
    </footer>
  );
}
