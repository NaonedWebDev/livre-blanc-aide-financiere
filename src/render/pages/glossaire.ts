import { escapeHtml, pageShell, standardHeader } from "../utils.ts";

const glossaire = {
  AMI: "Appel à Manifestation d'Intérêt. Invitation lancée par une institution publique pour identifier des projets correspondant à ses critères, avant un appel à projets formel.",
  AMOA: "Assistance à Maîtrise d'Ouvrage. Prestation de conseil qui aide une entreprise à définir, piloter et réceptionner un projet sans en assurer la réalisation technique.",
  CCI: "Chambre de Commerce et d'Industrie. Organisme public qui accompagne les entreprises dans leurs démarches et leur développement.",
  CII: "Crédit d'Impôt Innovation. Dispositif fiscal permettant aux PME de récupérer une partie des dépenses liées à l'innovation (prototypes, maquettes…).",
  CRM: "Customer Relationship Management. Logiciel qui centralise les informations sur les clients et prospects pour améliorer le suivi commercial. Aussi appelé GRC en français.",
  // DRAC: "Direction Régionale des Affaires Culturelles. Service de l'État qui gère les politiques culturelles à l'échelle d'une région.",
  EPCI: "Établissement Public de Coopération Intercommunale. Structure regroupant plusieurs communes (communauté de communes, métropole…) pour gérer des services communs.",
  ERP: "Enterprise Resource Planning. Logiciel central qui connecte et gère l'ensemble des fonctions d'une entreprise : comptabilité, stocks, achats, production, RH… Aussi appelé PGI en français.",
  ETI: "Entreprise de Taille Intermédiaire. Entreprise de 250 à 4 999 salariés avec un chiffre d'affaires inférieur à 1,5 milliard d'euros.",
  IA: "Intelligence Artificielle. Ensemble de technologies permettant à des machines d'effectuer des tâches qui nécessitent normalement l'intelligence humaine : analyse de données, génération de texte, prise de décision automatisée…",
  IoT: "Internet of Things. Objets physiques connectés à internet (capteurs, machines, équipements industriels) qui échangent des données en temps réel. Aussi appelé Internet des Objets.",
  MVP: "Minimum Viable Product. Première version simplifiée d'un produit numérique, conçue pour tester une idée avec un minimum de développement. Aussi appelé Produit Minimum Viable.",
  PME: "Petite et Moyenne Entreprise. Entreprise de moins de 250 salariés avec un chiffre d'affaires inférieur à 50 millions d'euros.",
  PMI: "Petite et Moyenne Industrie. Désigne les PME du secteur industriel ou manufacturier.",
  POC: "Proof of Concept. Prototype rapide et limité destiné à tester la faisabilité d'une idée avant d'engager un développement complet. Aussi appelé Preuve de Concept.",
  "R&D":
    "Recherche et Développement. Activités d'une entreprise visant à créer de nouveaux produits, services ou procédés, ou à améliorer ceux qui existent.",
  ROI: "Return on Investment. Indicateur qui mesure le gain financier généré par rapport au coût d'un investissement. Aussi appelé Retour sur Investissement.",
  TPE: "Très Petite Entreprise. Entreprise de moins de 10 salariés avec un chiffre d'affaires inférieur à 2 millions d'euros.",
};

export function glossairePage(pageNum: number): string {
  const glossaireEntries = Object.entries(glossaire);
  return pageShell(
    `
    ${standardHeader("Les mots clés à connaître")}
    <table class=" w-full overflow-hidden rounded-2xl border border-slate-200 text-sm text-left">
      <thead class="bg-navy text-white"><tr><th class="p-2 text-left">Terme</th><th class="p-2 text-left">Définition</th></tr></thead>  
       <tbody>
        ${glossaireEntries.map(([key, value], index) => `<tr class="${index % 2 ? "bg-slate-50" : "bg-white"} border-b border-slate-200"><td class="p-2 font-black text-xs">${escapeHtml(key)}</td><td class="p-2 text-xs">${escapeHtml(value)}</td></tr>`).join("")}
      </tbody>
      </table>
  `,
    pageNum,
  );
}
