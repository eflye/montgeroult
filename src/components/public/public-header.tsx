import Link from "next/link";
import { Building2, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Barre supérieure */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-600">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-end gap-4 py-2 text-sm">
            <Button
              asChild
              size="sm"
              className="bg-amber-400 font-semibold text-gray-900 hover:bg-amber-500"
            >
              <Link href="/#contact">
                <Phone className="mr-1.5 h-3.5 w-3.5" />
                Nous contacter
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <button className="flex h-8 w-8 items-center justify-center rounded bg-white/10 text-white transition-colors hover:bg-white/20">
                <span className="sr-only">Rafraîchir</span>
                🔄
              </button>
              <button className="h-8 w-8 rounded bg-white/10 text-xs font-bold text-white transition-colors hover:bg-white/20">
                A-
              </button>
              <button className="h-8 w-8 rounded bg-white/10 text-xs font-bold text-white transition-colors hover:bg-white/20">
                A+
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Header principal */}
      <div className="border-b-4 border-teal-600 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="rounded bg-teal-700 p-3">
                <Building2 className="h-10 w-10 text-white" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-gray-500">Ville de</div>
                <h1 className="text-3xl font-bold uppercase tracking-tight text-teal-700">
                  Montgeroult
                </h1>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              <Link
                href="/#ma-ville"
                className="rounded-sm bg-teal-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-800"
              >
                Ma ville
                <span className="ml-2">▼</span>
              </Link>
              <Link
                href="/#services"
                className="rounded-sm bg-teal-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-800"
              >
                Mes services & démarches
                <span className="ml-2">▼</span>
              </Link>
              <Link
                href="/#loisirs"
                className="rounded-sm bg-teal-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-800"
              >
                Mes loisirs
                <span className="ml-2">▼</span>
              </Link>
            </nav>

            {/* Recherche */}
            <Button size="icon" className="h-12 w-12 rounded-full bg-teal-700 hover:bg-teal-800">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
