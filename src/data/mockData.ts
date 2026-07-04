export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Modes de jeu', href: '#modes' },
  { label: 'Classements', href: '#classements' },
  { label: 'Abonnements', href: '#abonnements' },
];

export const features = [
  {
    title: 'Multijoueur en temps reel',
    description:
      'Affrontez vos amis ou des joueurs du monde entier dans des parties frenetiques de petit bac enrichi.',
    stat: '50K+',
    statLabel: 'parties par jour',
  },
  {
    title: 'Defis hebdomadaires',
    description:
      'Relevez de nouveaux defis chaque semaine et gagnez des recompenses exclusives pour votre avatar.',
    stat: '12',
    statLabel: 'defis actifs',
  },
  {
    title: 'Personnalisation totale',
    description:
      'Creez votre personnage unique, debloquez des themes de grille et des effets visuels epoustouflants.',
    stat: '200+',
    statLabel: 'elements cosmetiques',
  },
  {
    title: 'Classements dynamiques',
    description:
      'Grimpez les echelons, comparez vos scores et devenez la reference de votre region.',
    stat: 'Top 1',
    statLabel: 'objectif ultime',
  },
];

export const gameModes = [
  {
    id: 'solo',
    title: 'Mode Solo',
    subtitle: 'Entrainement et progression',
    description:
      'Perfectionnez votre vocabulaire avec des categories variees, des niveaux adaptatifs et un suivi de progression detaille.',
    image: 'https://images.unsplash.com/photo-1611996577449-4752a98f3ad8?w=800&q=80',
    tags: ['Categories illimitees', 'IA adaptative', 'Statistiques'],
    color: 'from-[#007BFF] to-[#40E0D0]',
  },
  {
    id: 'multi',
    title: 'Mode Multijoueur',
    subtitle: 'Duels et parties rapides',
    description:
      'Lancez une partie en un clic, rejoignez un salon public ou defiez vos contacts dans des matchs en direct.',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80',
    tags: ['Salons prives', 'Chat integre', 'Matchmaking'],
    color: 'from-[#7B1FA2] to-[#FF6B9D]',
  },
];

export const leaderboard = [
  { rank: 1, name: 'Sophie_L', score: 9840, avatar: 'SL', trend: '+120' },
  { rank: 2, name: 'MaxMot', score: 9720, avatar: 'MM', trend: '+85' },
  { rank: 3, name: 'LeaBac', score: 9650, avatar: 'LB', trend: '+62' },
  { rank: 4, name: 'TomLettre', score: 9410, avatar: 'TL', trend: '+44' },
  { rank: 5, name: 'NinaWord', score: 9280, avatar: 'NW', trend: '+31' },
];

export const weeklyChallenges = [
  { title: 'Marathon des voyages', progress: 78, reward: 'Theme tropical' },
  { title: 'Maitre des animaux', progress: 45, reward: 'Avatar fauve' },
  { title: 'Expert cinema', progress: 92, reward: 'Effet neon' },
];

export const pricingPlans = [
  {
    name: 'Gratuit',
    price: '0',
    period: 'pour toujours',
    features: ['Mode solo illimite', '3 parties multijoueur/jour', 'Classement local'],
    highlighted: false,
    cta: 'Commencer',
  },
  {
    name: 'Premium',
    price: '4,99',
    period: 'par mois',
    features: [
      'Multijoueur illimite',
      'Defis hebdomadaires exclusifs',
      'Personnalisation avancee',
      'Sans publicite',
    ],
    highlighted: true,
    cta: 'Essai gratuit 7 jours',
  },
  {
    name: 'Famille',
    price: '9,99',
    period: 'par mois',
    features: [
      'Jusqu a 6 comptes',
      'Tous les avantages Premium',
      'Salons prives familiaux',
      'Statistiques partagees',
    ],
    highlighted: false,
    cta: 'Choisir Famille',
  },
];

export const footerLinks = {
  produit: [
    { label: 'Fonctionnalites', href: '#modes' },
    { label: 'Classements', href: '#classements' },
    { label: 'Abonnements', href: '#abonnements' },
  ],
  legal: [
    { label: 'Mentions legales', href: '#' },
    { label: 'Politique de confidentialite', href: '#' },
    { label: 'Conditions generales', href: '#' },
  ],
  social: [
    { label: 'Twitter', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Discord', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
};

export const floatingLetters = ['A', 'B', 'C', 'M', 'V', 'L', 'P', 'S', 'T', 'R'];
