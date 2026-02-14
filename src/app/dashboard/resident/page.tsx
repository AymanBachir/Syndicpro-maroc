"use client";

import {
  CheckCircle2,
  XCircle,
  History,
  Building2,
  Receipt,
} from "lucide-react";
import {
  residentConnecte,
  historiqueVirements,
  vieImmeuble,
} from "@/lib/mock-data";

// Pour tester la vue "en retard", basculer sur residentEnRetard
const currentResident = residentConnecte;

export default function DashboardResidentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-bleu-roi">Espace Résident</h1>
        <p className="text-gray-600 mt-1">
          {currentResident.nom} — Appartement {currentResident.appartement}
        </p>
      </div>

      {/* Mon État */}
      <section className="rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden">
        <h2 className="sr-only">Mon état de paiement</h2>
        <div
          className={`p-6 sm:p-8 ${
            currentResident.aJour
              ? "bg-green-50 border-l-4 border-green-500"
              : "bg-amber-50 border-l-4 border-amber-500"
          }`}
        >
          <div className="flex items-start gap-4">
            {currentResident.aJour ? (
              <CheckCircle2 className="h-12 w-12 text-green-600 shrink-0" />
            ) : (
              <XCircle className="h-12 w-12 text-amber-600 shrink-0" />
            )}
            <div>
              {currentResident.aJour ? (
                <>
                  <h3 className="text-lg font-semibold text-green-800">
                    Vous êtes à jour
                  </h3>
                  <p className="text-green-700 mt-1">
                    Toutes vos cotisations sont à jour. Merci pour votre régularité.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-amber-800">
                    Vous devez {currentResident.montantDu} MAD
                  </h3>
                  <p className="text-amber-700 mt-1">
                    Cotisation {currentResident.moisEnRetard} impayée. Merci de régulariser au plus tôt.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Historique des virements */}
      <section className="rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center gap-2">
          <History className="h-5 w-5 text-bleu-roi" />
          <h2 className="font-semibold text-bleu-roi">Historique de mes paiements</h2>
        </div>
        <ul className="divide-y divide-gray-100">
          {historiqueVirements.map((v) => (
            <li key={v.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-medium text-gray-900">{v.motif}</p>
                <p className="text-sm text-gray-500">
                  {new Date(v.date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-bleu-roi">
                  {v.montant.toLocaleString("fr-MA")} MAD
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    v.statut === "reçu"
                      ? "bg-green-100 text-green-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {v.statut === "reçu" ? "Reçu" : "En attente"}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Vie de l'immeuble */}
      <section className="rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-bleu-roi" />
          <h2 className="font-semibold text-bleu-roi">Vie de l&apos;immeuble</h2>
        </div>
        <p className="px-4 sm:px-6 pt-2 text-sm text-gray-600">
          Fil des dépenses du syndic pour la transparence.
        </p>
        <ul className="divide-y divide-gray-100 p-4 sm:p-6">
          {vieImmeuble.map((d) => (
            <li key={d.id} className="py-4 first:pt-2 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-bleu-roi/10 flex items-center justify-center shrink-0">
                  <Receipt className="h-5 w-5 text-bleu-roi" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{d.titre}</p>
                  <p className="text-xs text-gray-500">
                    {d.categorie} — {new Date(d.date).toLocaleDateString("fr-FR")}
                  </p>
                </div>
              </div>
              <span className="sm:ml-auto font-semibold text-bleu-roi">
                {d.montant.toLocaleString("fr-MA")} MAD
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
