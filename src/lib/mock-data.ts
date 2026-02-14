// Données fictives pour démonstration SyndicPro Maroc

export type StatutResident = "à_jour" | "en_retard";

export interface Resident {
  id: string;
  nom: string;
  appartement: string;
  telephone: string;
  statut: StatutResident;
  montantDu?: number;
  moisEnRetard?: string;
}

export interface Depense {
  id: string;
  titre: string;
  montant: number;
  categorie: string;
  date: string;
  photoUrl?: string;
  description?: string;
}

export interface Virement {
  id: string;
  date: string;
  montant: number;
  motif: string;
  statut: "reçu" | "en_attente";
}

// Résidents démo (2 uniquement)
export const residents: Resident[] = [
  { id: "1", nom: "Ayman Ganouni", appartement: "A1", telephone: "33754827154", statut: "à_jour" },
  { id: "2", nom: "Fati Alaoui", appartement: "A2", telephone: "212773780774", statut: "en_retard", montantDu: 200, moisEnRetard: "Mars" },
];

// Dépenses fictives (syndic)
export const depenses: Depense[] = [
  { id: "1", titre: "Entretien ascenseur", montant: 3500, categorie: "Maintenance", date: "2024-02-10", description: "Révision trimestrielle" },
  { id: "2", titre: "Électricité parties communes", montant: 1200, categorie: "Fluides", date: "2024-02-05" },
  { id: "3", titre: "Nettoyage hall", montant: 800, categorie: "Propreté", date: "2024-01-28" },
  { id: "4", titre: "Réparation porte garage", montant: 2200, categorie: "Maintenance", date: "2024-01-15" },
  { id: "5", titre: "Gardiennage Janvier", montant: 4500, categorie: "Sécurité", date: "2024-01-31" },
];

// Recettes mensuelles (pour graphique)
export const recettesParMois = [
  { mois: "Oct", montant: 42000 },
  { mois: "Nov", montant: 43500 },
  { mois: "Déc", montant: 41000 },
  { mois: "Jan", montant: 44000 },
  { mois: "Fév", montant: 42800 },
  { mois: "Mar", montant: 45200 },
];

export const depensesParMois = [
  { mois: "Oct", montant: 18500 },
  { mois: "Nov", montant: 19200 },
  { mois: "Déc", montant: 21000 },
  { mois: "Jan", montant: 19800 },
  { mois: "Fév", montant: 15200 },
  { mois: "Mar", montant: 16800 },
];

// Solde caisse (syndic)
export const soldeCaisse = 45000;

// Vue résident : état du résident connecté (Ayman à jour)
export const residentConnecte = {
  nom: "Ayman Ganouni",
  appartement: "A1",
  aJour: true,
  montantDu: 0,
  moisEnRetard: null as string | null,
};

// Résident en retard pour tester la vue "impayé"
export const residentEnRetard = {
  nom: "Fati Alaoui",
  appartement: "A2",
  aJour: false,
  montantDu: 200,
  moisEnRetard: "Mars",
};

// Historique virements du résident connecté
export const historiqueVirements: Virement[] = [
  { id: "v1", date: "2024-02-01", montant: 350, motif: "Cotisation Février 2024", statut: "reçu" },
  { id: "v2", date: "2024-01-02", montant: 350, motif: "Cotisation Janvier 2024", statut: "reçu" },
  { id: "v3", date: "2023-12-01", montant: 350, motif: "Cotisation Décembre 2023", statut: "reçu" },
];

// Fil d'actualité (vie de l'immeuble) = dernières dépenses pour transparence
export const vieImmeuble = depenses.slice(0, 5).map((d) => ({
  id: d.id,
  titre: d.titre,
  montant: d.montant,
  date: d.date,
  categorie: d.categorie,
}));
