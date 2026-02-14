import Link from "next/link";
import {
  Wallet,
  MessageCircle,
  Receipt,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Building2,
  Shield,
  Smartphone,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-bleu-roi" />
            <span className="font-bold text-xl text-bleu-roi">SyndicPro Maroc</span>
          </div>
          <Link
            href="/dashboard"
            className="rounded-lg bg-bleu-roi text-white px-4 py-2.5 text-sm font-medium hover:bg-bleu-roi-light transition-colors"
          >
            Connexion
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-bleu-roi to-bleu-roi-dark text-white py-16 sm:py-24 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
            Gérez votre Copropriété en toute transparence.
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            L’outil simple pour les syndics : suivi des cotisations, relances WhatsApp et preuves des dépenses en un clic.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-white text-bleu-roi px-8 py-4 text-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
          >
            Essai Gratuit
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Problème / Solution */}
      <section className="py-16 sm:py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-bleu-roi text-center mb-12">
            Fini les fichiers Excel perdus. Fini les conflits entre voisins.
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="flex gap-4 p-6 rounded-2xl bg-red-50 border border-red-100">
              <XCircle className="h-8 w-8 text-red-500 shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-red-800 mb-2">Avant</h3>
                <p className="text-red-700 text-sm">
                  Tableaux Excel éparpillés, résidents qui contestent les montants, relances oubliées et manque de preuves pour les dépenses.
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-6 rounded-2xl bg-green-50 border border-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600 shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-green-800 mb-2">Avec SyndicPro</h3>
                <p className="text-green-700 text-sm">
                  Tout est centralisé, visible et tracé. Les résidents voient leurs cotisations et les dépenses. Les relances partent en un clic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section className="py-16 sm:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-bleu-roi text-center mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Conçu pour les syndics bénévoles et les petites agences au Maroc.
          </p>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-bleu-roi/10 flex items-center justify-center mb-4">
                <Wallet className="h-6 w-6 text-bleu-roi" />
              </div>
              <h3 className="font-semibold text-lg text-bleu-roi mb-2">Suivi des paiements en temps réel</h3>
              <p className="text-gray-600 text-sm">
                Voyez en un coup d’œil qui est à jour et qui doit des cotisations. Plus de calculs à la main.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-bleu-roi/10 flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-bleu-roi" />
              </div>
              <h3 className="font-semibold text-lg text-bleu-roi mb-2">Communication simple (WhatsApp intégré)</h3>
              <p className="text-gray-600 text-sm">
                Relancez les impayés en un clic avec un message pré-rempli vers WhatsApp. Rapide et professionnel.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-bleu-roi/10 flex items-center justify-center mb-4">
                <Receipt className="h-6 w-6 text-bleu-roi" />
              </div>
              <h3 className="font-semibold text-lg text-bleu-roi mb-2">Transparence des dépenses (Preuves en photo)</h3>
              <p className="text-gray-600 text-sm">
                Enregistrez chaque dépense avec une photo. Les résidents consultent la vie de l’immeuble en toute confiance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prix */}
      <section className="py-16 sm:py-20 px-4 bg-bleu-roi text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Un prix simple et transparent</h2>
          <p className="text-blue-100 text-lg mb-8">
            Facturé par appartement. Pas de surprise.
          </p>
          <div className="inline-flex flex-col items-center rounded-2xl bg-white/10 backdrop-blur px-10 py-8 border border-white/20">
            <span className="text-4xl sm:text-5xl font-bold">15 DH</span>
            <span className="text-blue-200 mt-1">/ mois / appartement</span>
            <p className="text-sm text-blue-100 mt-4">Essai gratuit 30 jours. Sans engagement.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex justify-center gap-3 mb-6">
            <Shield className="h-8 w-8 text-bleu-roi" />
            <Smartphone className="h-8 w-8 text-bleu-roi" />
          </div>
          <h2 className="text-xl font-bold text-bleu-roi mb-2">Prêt à simplifier votre syndic ?</h2>
          <p className="text-gray-600 mb-6">Rejoignez les syndics qui font confiance à SyndicPro Maroc.</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-bleu-roi text-white px-6 py-3 font-medium hover:bg-bleu-roi-light transition-colors"
          >
            Démarrer l’essai gratuit
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bleu-roi-dark text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6" />
              <span className="font-bold">SyndicPro Maroc</span>
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
              <Link href="#" className="hover:text-white transition-colors">Mentions légales</Link>
              <Link href="#" className="hover:text-white transition-colors">CGU</Link>
              <Link href="#" className="hover:text-white transition-colors">Confidentialité</Link>
              <Link href="#" className="hover:text-white transition-colors">Contact</Link>
            </nav>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-blue-200">
            <p>Contact : +212 5 00 00 00 00 — contact@syndicpro-maroc.ma</p>
            <p className="mt-2">© {new Date().getFullYear()} SyndicPro Maroc. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
