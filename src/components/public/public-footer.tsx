import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="mt-auto bg-teal-900 text-teal-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* À propos */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Building2 className="h-6 w-6 text-white" />
              <h3 className="font-bold text-white">Montgeroult</h3>
            </div>
            <p className="text-sm text-gray-400">
              Commune du Val-d'Oise, située en région Île-de-France.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-bold text-white">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>
                  Place de la Mairie
                  <br />
                  95680 Montgeroult
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <a href="tel:0134676767" className="hover:text-white">
                  01 34 67 67 67
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <a href="mailto:mairie@montgeroult.fr" className="hover:text-white">
                  mairie@montgeroult.fr
                </a>
              </li>
            </ul>
          </div>

          {/* Liens utiles */}
          <div>
            <h3 className="mb-4 font-bold text-white">Liens utiles</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/mentions-legales" className="hover:text-white">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/politique-confidentialite" className="hover:text-white">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link href="/accessibilite" className="hover:text-white">
                  Accessibilité
                </Link>
              </li>
              <li>
                <Link href="/plan-site" className="hover:text-white">
                  Plan du site
                </Link>
              </li>
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h3 className="mb-4 font-bold text-white">Horaires d'ouverture</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <strong className="text-white">Lundi :</strong> 14h - 17h
              </li>
              <li>
                <strong className="text-white">Mardi :</strong> Fermé
              </li>
              <li>
                <strong className="text-white">Mercredi :</strong> 9h - 12h
              </li>
              <li>
                <strong className="text-white">Jeudi :</strong> 14h - 17h
              </li>
              <li>
                <strong className="text-white">Vendredi :</strong> 9h - 12h
              </li>
              <li>
                <strong className="text-white">Samedi :</strong> Sur RDV
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-teal-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-teal-300 md:flex-row">
            <p>© {new Date().getFullYear()} Mairie de Montgeroult - Tous droits réservés</p>
            <div className="flex items-center gap-4">
              <span>Site officiel de la commune</span>
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
                <span className="text-xs font-bold text-teal-900">RF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
