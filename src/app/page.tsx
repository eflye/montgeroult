import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  Calendar,
  Bell,
  MapPin,
  ChevronRight,
  FileText,
  Phone,
  Mail,
} from "lucide-react";
import { PublicHeader } from "@/components/public/public-header";
import { PublicFooter } from "@/components/public/public-footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section avec image de fond */}
        <section className="relative h-[600px] overflow-hidden">
          {/* Image de fond avec overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-teal-700/60">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%221920%22 height=%22600%22%3E%3Crect fill=%22%23134e4a%22 width=%221920%22 height=%22600%22/%3E%3C/svg%3E')",
              }}
            />
          </div>

          {/* Contenu hero */}
          <div className="relative flex h-full items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <div className="mb-8 h-1 w-24 bg-amber-400"></div>
                <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-6xl">
                  Bienvenue
                  <br />
                  dans la ville de Montgeroult
                </h1>
              </div>
            </div>

            {/* Sidebar accès rapide */}
            <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-l-lg bg-teal-800 text-white shadow-2xl xl:block">
              <div className="rounded-tl-lg bg-teal-900 px-6 py-4">
                <h3 className="text-center text-sm font-bold uppercase tracking-wider">
                  Accès rapide
                </h3>
              </div>
              <nav className="py-2">
                <Link
                  href="#rdv"
                  className="flex items-center gap-3 border-b border-teal-700 px-6 py-4 transition-colors hover:bg-teal-700"
                >
                  <Calendar className="h-6 w-6" />
                  <span className="text-sm">
                    RDV titres
                    <br />
                    d&apos;identité
                  </span>
                </Link>
                <Link
                  href="#menus"
                  className="flex items-center gap-3 border-b border-teal-700 px-6 py-4 transition-colors hover:bg-teal-700"
                >
                  <FileText className="h-6 w-6" />
                  <span className="text-sm">Menus scolaires</span>
                </Link>
                <Link
                  href="#dechets"
                  className="flex items-center gap-3 border-b border-teal-700 px-6 py-4 transition-colors hover:bg-teal-700"
                >
                  <Bell className="h-6 w-6" />
                  <span className="text-sm">
                    Calendrier
                    <br />
                    collecte déchets
                  </span>
                </Link>
                <Link
                  href="#assos"
                  className="flex items-center gap-3 border-b border-teal-700 px-6 py-4 transition-colors hover:bg-teal-700"
                >
                  <MapPin className="h-6 w-6" />
                  <span className="text-sm">Guide des assos</span>
                </Link>
                <Link
                  href="#horaires"
                  className="flex items-center gap-3 rounded-bl-lg px-6 py-4 transition-colors hover:bg-teal-700"
                >
                  <Phone className="h-6 w-6" />
                  <span className="text-sm">
                    Horaires de la
                    <br />
                    mairie
                  </span>
                </Link>
              </nav>
            </div>
          </div>

          {/* Indicateurs carrousel */}
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
            <button className="h-3 w-3 rounded-full bg-white/40 transition-colors hover:bg-white/60"></button>
            <button className="h-3 w-3 rounded-full bg-amber-400"></button>
            <button className="h-3 w-3 rounded-full bg-white/40 transition-colors hover:bg-white/60"></button>
            <button className="h-3 w-3 rounded-full bg-white/40 transition-colors hover:bg-white/60"></button>
          </div>
        </section>

        {/* Accès rapides */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-4">
              <Card className="border-t-4 border-t-teal-600 transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardHeader className="pb-4 text-center">
                  <div className="mx-auto mb-4 w-fit rounded-full bg-teal-100 p-5">
                    <FileText className="h-10 w-10 text-teal-700" />
                  </div>
                  <CardTitle className="text-xl text-teal-800">Actualités</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="mb-4 text-sm text-gray-600">Dernières nouvelles de la commune</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-700 text-teal-700 hover:bg-teal-50"
                  >
                    Voir plus
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-amber-500 transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardHeader className="pb-4 text-center">
                  <div className="mx-auto mb-4 w-fit rounded-full bg-amber-100 p-5">
                    <Calendar className="h-10 w-10 text-amber-600" />
                  </div>
                  <CardTitle className="text-xl text-teal-800">Agenda</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="mb-4 text-sm text-gray-600">Événements et manifestations</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-700 text-teal-700 hover:bg-teal-50"
                  >
                    Voir plus
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-blue-500 transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardHeader className="pb-4 text-center">
                  <div className="mx-auto mb-4 w-fit rounded-full bg-blue-100 p-5">
                    <MapPin className="h-10 w-10 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl text-teal-800">Services</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="mb-4 text-sm text-gray-600">Annuaire des services</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-700 text-teal-700 hover:bg-teal-50"
                  >
                    Voir plus
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-red-500 transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardHeader className="pb-4 text-center">
                  <div className="mx-auto mb-4 w-fit rounded-full bg-red-100 p-5">
                    <Bell className="h-10 w-10 text-red-600" />
                  </div>
                  <CardTitle className="text-xl text-teal-800">Alertes</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="mb-4 text-sm text-gray-600">Informations urgentes</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-teal-700 text-teal-700 hover:bg-teal-50"
                  >
                    Voir plus
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Section Actualités */}
        <section id="actualites" className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="mb-10 flex items-center justify-between">
              <div>
                <h2 className="mb-2 text-4xl font-bold text-teal-800">Actualités</h2>
                <div className="h-1 w-20 bg-amber-400"></div>
              </div>
              <Button variant="outline" className="border-teal-700 text-teal-700 hover:bg-teal-50">
                Toutes les actualités
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <Card className="overflow-hidden border-0 transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-teal-100 to-teal-200">
                  <FileText className="h-16 w-16 text-teal-600" />
                </div>
                <CardHeader>
                  <div className="mb-2 text-xs font-semibold text-teal-600">01 JANVIER 2026</div>
                  <CardTitle className="line-clamp-2 text-teal-900">
                    Aucune actualité disponible
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    Consultez régulièrement cette page pour rester informé des événements de la
                    commune.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="h-auto p-0 font-semibold text-teal-700">
                    Lire la suite →
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Section Services */}
        <section id="services" className="bg-gradient-to-b from-gray-50 to-white py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold text-teal-800">Démarches et services</h2>
              <div className="mx-auto mb-4 h-1 w-20 bg-amber-400"></div>
              <p className="text-lg text-gray-600">
                Accédez à l&apos;ensemble des services municipaux en ligne
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-0 bg-gradient-to-br from-white to-teal-50 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-600">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-teal-900">État civil</CardTitle>
                  <CardDescription className="text-gray-600">
                    Demande d&apos;actes de naissance, mariage, décès
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-teal-700 hover:bg-teal-800">
                    Accéder au service
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-white to-amber-50 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-teal-900">Urbanisme</CardTitle>
                  <CardDescription className="text-gray-600">
                    Permis de construire, déclarations de travaux
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-teal-700 hover:bg-teal-800">
                    Accéder au service
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-white to-blue-50 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-teal-900">Vie scolaire</CardTitle>
                  <CardDescription className="text-gray-600">
                    Inscriptions école, cantine, activités périscolaires
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-teal-700 hover:bg-teal-800">
                    Accéder au service
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Section Contact */}
        <section id="contact" className="bg-blue-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <div className="mb-12 text-center">
                <h2 className="mb-2 text-3xl font-bold text-gray-900">Nous contacter</h2>
                <p className="text-gray-600">L&apos;équipe municipale est à votre écoute</p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-blue-900">Mairie de Montgeroult</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-5 w-5 text-blue-900" />
                      <div>
                        <p className="font-medium">Adresse</p>
                        <p className="text-sm text-gray-600">Place de la Mairie</p>
                        <p className="text-sm text-gray-600">95680 Montgeroult</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-1 h-5 w-5 text-blue-900" />
                      <div>
                        <p className="font-medium">Téléphone</p>
                        <a href="tel:0134676767" className="text-sm text-blue-900 hover:underline">
                          01 34 67 67 67
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="mt-1 h-5 w-5 text-blue-900" />
                      <div>
                        <p className="font-medium">Email</p>
                        <a
                          href="mailto:mairie@montgeroult.fr"
                          className="text-sm text-blue-900 hover:underline"
                        >
                          mairie@montgeroult.fr
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-blue-900">Horaires d&apos;ouverture</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium">Lundi</span>
                      <span className="text-gray-600">14h - 17h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Mardi</span>
                      <span className="text-gray-600">Fermé</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Mercredi</span>
                      <span className="text-gray-600">9h - 12h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Jeudi</span>
                      <span className="text-gray-600">14h - 17h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Vendredi</span>
                      <span className="text-gray-600">9h - 12h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Samedi</span>
                      <span className="text-gray-600">Sur rendez-vous</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
