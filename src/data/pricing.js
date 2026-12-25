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
    id: 'musculation_cross_training',
    name: 'Musculation / Cross Training',
    description:
      'Accès à la salle avec machines et zones de musculation/cross training.',
    plans: [
      { id: 'mct_1',         frequency: '1x Semaine', sessions: '4 séances / mois',  monthlyRate: 1800, allowMultiActivity: true },
      { id: 'mct_2',         frequency: '2x Semaine', sessions: '8 séances / mois',  monthlyRate: 2500, allowMultiActivity: true },
      { id: 'mct_3',         frequency: '3x Semaine', sessions: '12 séances / mois', monthlyRate: 3500, recommended: true, allowMultiActivity: true },
      { id: 'mct_4',         frequency: '4x Semaine', sessions: '16 séances / mois', monthlyRate: 4500, allowMultiActivity: true },
      { id: 'mct_unlimited', frequency: 'Illimité',   sessions: 'Accès total',       monthlyRate: 6000, allowMultiActivity: true },
    ],
  },
  {
    id: 'musculation_avec_crossfit',
    name: 'Musculation & CrossFit',
    description:
      'Le pack complet incluant la musculation classique et les séances encadrées de CrossFit. Validité : 1 mois.',
    plans: [
      { id: 'mcf_1',         frequency: '4 Séances / Mois',  sessions: '1x Semaine',  monthlyRate: 2000, allowMultiActivity: true },
      { id: 'mcf_2',         frequency: '8 Séances / Mois',  sessions: '2x Semaine',  monthlyRate: 3000, allowMultiActivity: true },
      { id: 'mcf_3',         frequency: '12 Séances / Mois', sessions: '3x Semaine',  monthlyRate: 4000, recommended: true, allowMultiActivity: true },
      { id: 'mcf_4',         frequency: '16 Séances / Mois', sessions: '4x Semaine',  monthlyRate: 5000, allowMultiActivity: true },
      { id: 'mcf_unlimited', frequency: 'Illimité',          sessions: 'Accès total', monthlyRate: 6500, allowMultiActivity: true },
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
