import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Calendar, Bell, MapPin, Users, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white">
        <div className="container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold tracking-tight lg:text-6xl">
              Restez connecté avec votre ville
            </h1>
            <p className="mt-6 text-xl text-blue-100">
              Toutes les actualités, événements et alertes de votre collectivité en un seul
              endroit. Simple, moderne et accessible.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-blue-50">
                <Link href="/auth/signin">Commencer</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white/10">
                <Link href="#features">En savoir plus</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
              Tout ce dont votre ville a besoin
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Une plateforme complète pour la communication locale
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <Building2 className="h-10 w-10 text-blue-600" />
                <CardTitle>Actualités</CardTitle>
                <CardDescription>
                  Publiez et consultez les dernières nouvelles de votre collectivité
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Calendar className="h-10 w-10 text-purple-600" />
                <CardTitle>Événements</CardTitle>
                <CardDescription>
                  Agenda complet des manifestations, activités et rendez-vous
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Bell className="h-10 w-10 text-orange-600" />
                <CardTitle>Alertes</CardTitle>
                <CardDescription>
                  Recevez les informations urgentes en temps réel
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <MapPin className="h-10 w-10 text-green-600" />
                <CardTitle>Annuaire</CardTitle>
                <CardDescription>
                  Trouvez facilement les commerces et services locaux
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-indigo-600" />
                <CardTitle>Multi-organismes</CardTitle>
                <CardDescription>
                  Support pour villes, associations et structures locales
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="h-10 w-10 text-yellow-600" />
                <CardTitle>PWA</CardTitle>
                <CardDescription>
                  Installable sur mobile et desktop, fonctionne hors ligne
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
            Prêt à moderniser votre communication ?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Rejoignez les collectivités qui font confiance à Montgeroult
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/auth/signin">Créer un compte</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © 2026 Montgeroult. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                CGU
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Confidentialité
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
