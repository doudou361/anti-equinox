/**
 * Pricing data for Équinox Sports Club.
 *
 * monthlyRate is always a plain number (DA).
 * The Pricing component and backend use lib/pricing.js to compute all
 * multi-month totals from these numbers — never hardcoded.
 */
export const MULTI_ACTIVITY_MONTHLY_RATE = 1000;

export const pricingCategories = [
  {
    id: 'musculation_crossfit',
    name: 'Musculation & CrossFit',
    description:
      'Accès complet aux espaces Musculation & CrossFit. Validité des abonnements : 1 mois.',
    plans: [
      { id: 'mc_4',         frequency: '4 Séances / Mois',  sessions: '1x Semaine',  monthlyRate: 2000, allowMultiActivity: true },
      { id: 'mc_8',         frequency: '8 Séances / Mois',  sessions: '2x Semaine',  monthlyRate: 3000, allowMultiActivity: true },
      { id: 'mc_12',        frequency: '12 Séances / Mois', sessions: '3x Semaine',  monthlyRate: 4000, recommended: true, allowMultiActivity: true },
      { id: 'mc_16',        frequency: '16 Séances / Mois', sessions: '4x Semaine',  monthlyRate: 5000, allowMultiActivity: true },
      { id: 'mc_unlimited', frequency: 'Illimité',          sessions: 'Accès total', monthlyRate: 6500, allowMultiActivity: true },
    ],
  },
  {
    id: 'pack_vip',
    name: 'Pack VIP',
    description: "L'expérience premium absolue de l'Équinox Sports Club.",
    plans: [
      {
        id: 'vip_1',
        frequency: 'Mensuel',
        sessions: 'Accès illimité toute la journée',
        monthlyRate: 10000,
        allowMultiActivity: false,
        benefits: [
          "Bouteille d'eau gratuite",
          'Serviette offerte',
          'Accès prioritaire',
          'Coaching personnalisé',
        ],
      },
    ],
  },
  {
    id: 'seance_libre',
    name: 'Séance Libre',
    description:
      'Venez vous entraîner pour une seule séance, sans engagement.',
    plans: [
      {
        id: 'seance_1',
        frequency: '1 Séance',
        sessions: 'Accès unitaire',
        monthlyRate: 700,
        allowMultiActivity: false,
      },
    ],
  },
];
