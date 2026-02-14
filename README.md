# SyndicPro Maroc

Solution SaaS de gestion de copropriété pour le Maroc : site vitrine + dashboard Syndic et Résident.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (Bleu Roi & Blanc, mobile first)
- **Lucide React** (icônes)
- **Données fictives** (aucune base de données requise)

## Démarrage

```bash
cd syndicpro-maroc
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Structure

- **`/`** — Landing page (hero, problème/solution, fonctionnalités, prix, footer)
- **`/dashboard`** — Vue **Syndic** : solde, graphique recettes/dépenses, liste résidents, relance WhatsApp, ajout dépense
- **`/dashboard/resident`** — Vue **Résident** : mon état (à jour / montant dû), historique virements, vie de l’immeuble

## Données de démo

Tout est piloté par `src/lib/mock-data.ts`. Pour tester la vue résident « en retard », remplacer `residentConnecte` par `residentEnRetard` dans `src/app/dashboard/resident/page.tsx`.

## Relance WhatsApp

Le bouton « Relance WhatsApp » ouvre `wa.me` avec un message pré-rempli (numéros fictifs en mock data).
