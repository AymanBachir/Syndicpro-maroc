"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Wallet,
  Users,
  Plus,
  MessageCircle,
  Receipt,
} from "lucide-react";
import {
  residents,
  depenses,
  soldeCaisse,
  recettesParMois,
  depensesParMois,
} from "@/lib/mock-data";

const MESSAGE_RELANCE =
  "Bonjour, sauf erreur, votre cotisation de Mars est impayée. Merci.";

function buildWhatsAppUrl(phone: string, message: string) {
  const encoded = encodeURIComponent(message);
  const num = phone.replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encoded}`;
}

export default function DashboardSyndicPage() {
  const [showAddDepense, setShowAddDepense] = useState(false);
  const [newDepense, setNewDepense] = useState({
    titre: "",
    montant: "",
    categorie: "Maintenance",
  });

  const maxRecettes = Math.max(...recettesParMois.map((r) => r.montant));
  const maxDepenses = Math.max(...depensesParMois.map((d) => d.montant));
  const maxVal = Math.max(maxRecettes, maxDepenses);

  const enRetard = residents.filter((r) => r.statut === "en_retard");

  const handleAddDepense = (e: React.FormEvent) => {
    e.preventDefault();
    // En démo on ne persiste pas, juste on ferme le formulaire
    setNewDepense({ titre: "", montant: "", categorie: "Maintenance" });
    setShowAddDepense(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-bleu-roi">Tableau de bord</h1>
        <p className="text-gray-600 mt-1">Vue Syndic — Immeuble Les Oliviers</p>
      </div>

      {/* Solde + Graphique */}
      <section className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 rounded-2xl bg-bleu-roi text-white p-6 shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="h-5 w-5" />
            <span className="text-sm font-medium text-blue-200">Solde en caisse</span>
          </div>
          <p className="text-3xl sm:text-4xl font-bold">
            {soldeCaisse.toLocaleString("fr-MA")} <span className="text-lg font-normal text-blue-200">MAD</span>
          </p>
        </div>
        <div className="lg:col-span-2 rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
          <h3 className="font-semibold text-bleu-roi mb-4">Recettes vs Dépenses (6 derniers mois)</h3>
          <div className="flex items-end gap-2 sm:gap-3 h-40">
            {recettesParMois.map((r, i) => (
              <div key={r.mois} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-bleu-roi/80 rounded-t min-h-[4px]"
                  style={{ height: `${(r.montant / maxVal) * 120}px` }}
                />
                <div
                  className="w-full bg-amber-500/80 rounded-t min-h-[4px]"
                  style={{ height: `${(depensesParMois[i].montant / maxVal) * 120}px` }}
                />
                <span className="text-xs text-gray-500 mt-1">{r.mois}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-3 text-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-bleu-roi/80" /> Recettes
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-500/80" /> Dépenses
            </span>
          </div>
        </div>
      </section>

      {/* Liste Résidents */}
      <section className="rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-semibold text-bleu-roi flex items-center gap-2">
            <Users className="h-5 w-5" />
            Résidents
          </h2>
          {enRetard.length > 0 && (
            <p className="text-sm text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg">
              {enRetard.length} en retard de paiement
            </p>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm">
                <th className="px-4 py-3 font-medium">Nom</th>
                <th className="px-4 py-3 font-medium">Appartement</th>
                <th className="px-4 py-3 font-medium">Statut</th>
                <th className="px-4 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {residents.map((r) => (
                <tr key={r.id} className="border-t border-gray-100 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-gray-900">{r.nom}</td>
                  <td className="px-4 py-3 text-gray-600">{r.appartement}</td>
                  <td className="px-4 py-3">
                    {r.statut === "à_jour" ? (
                      <span className="inline-flex items-center gap-1 text-green-700 bg-green-50 px-2.5 py-1 rounded-full text-sm">
                        À jour
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full text-sm">
                        En retard {r.montantDu} MAD
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {r.statut === "en_retard" && (
                      <a
                        href={buildWhatsAppUrl(r.telephone, MESSAGE_RELANCE)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 text-white px-3 py-1.5 text-sm font-medium hover:bg-green-700"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Relance WhatsApp
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dépenses + Formulaire */}
      <section className="rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-semibold text-bleu-roi flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Dépenses
          </h2>
          <button
            type="button"
            onClick={() => setShowAddDepense(!showAddDepense)}
            className="inline-flex items-center gap-2 rounded-lg bg-bleu-roi text-white px-4 py-2 text-sm font-medium hover:bg-bleu-roi-light"
          >
            <Plus className="h-4 w-4" />
            Ajouter une dépense
          </button>
        </div>

        {showAddDepense && (
          <form
            onSubmit={handleAddDepense}
            className="p-4 sm:p-6 bg-gray-50 border-b border-gray-200"
          >
            <h3 className="font-medium text-bleu-roi mb-4">Nouvelle dépense</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                <input
                  type="text"
                  value={newDepense.titre}
                  onChange={(e) => setNewDepense((d) => ({ ...d, titre: e.target.value }))}
                  placeholder="Ex: Entretien ascenseur"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Montant (MAD)</label>
                <input
                  type="number"
                  value={newDepense.montant}
                  onChange={(e) => setNewDepense((d) => ({ ...d, montant: e.target.value }))}
                  placeholder="0"
                  min="0"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                <select
                  value={newDepense.categorie}
                  onChange={(e) => setNewDepense((d) => ({ ...d, categorie: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="Maintenance">Maintenance</option>
                  <option value="Fluides">Fluides</option>
                  <option value="Propreté">Propreté</option>
                  <option value="Sécurité">Sécurité</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
              <div className="flex items-end">
                <span className="text-sm text-gray-500">Photo : simulée en démo</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                type="submit"
                className="rounded-lg bg-bleu-roi text-white px-4 py-2 text-sm font-medium hover:bg-bleu-roi-light"
              >
                Enregistrer
              </button>
              <button
                type="button"
                onClick={() => setShowAddDepense(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Annuler
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Titre</th>
                <th className="px-4 py-3 font-medium">Catégorie</th>
                <th className="px-4 py-3 font-medium text-right">Montant</th>
              </tr>
            </thead>
            <tbody>
              {depenses.map((d) => (
                <tr key={d.id} className="border-t border-gray-100">
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(d.date).toLocaleDateString("fr-FR")}
                  </td>
                  <td className="px-4 py-3 font-medium">{d.titre}</td>
                  <td className="px-4 py-3 text-gray-600">{d.categorie}</td>
                  <td className="px-4 py-3 text-right font-medium">
                    {d.montant.toLocaleString("fr-MA")} MAD
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
