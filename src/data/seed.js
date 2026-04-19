// Données de référence du festival — seed initial (cohérent avec l'énoncé).
// Budget global : 60 994 €. Dates : 25 & 26 juillet 2026.

export const FESTIVAL = {
  name: 'La Fête du Bout du Haut 2026',
  place: 'Gremevilliers — Compagnons du Légume',
  dates: ['2026-07-25', '2026-07-26'],
  budgetTotal: 60994,
}

export const ZONES = [
  { id: 'buvette', label: 'Buvette', color: '#22c55e' },
  { id: 'accueil', label: 'Accueil', color: '#3b82f6' },
  { id: 'technique', label: 'Technique', color: '#8b5cf6' },
  { id: 'restauration', label: 'Restauration', color: '#f59e0b' },
  { id: 'famille', label: 'Espace Famille', color: '#ec4899' },
]

// Créneaux de 3h sur 2 jours
export const SLOTS = [
  { id: 's1', day: '25/07', label: '10h-13h' },
  { id: 's2', day: '25/07', label: '13h-16h' },
  { id: 's3', day: '25/07', label: '16h-19h' },
  { id: 's4', day: '25/07', label: '19h-22h' },
  { id: 's5', day: '26/07', label: '10h-13h' },
  { id: 's6', day: '26/07', label: '13h-16h' },
  { id: 's7', day: '26/07', label: '16h-19h' },
  { id: 's8', day: '26/07', label: '19h-22h' },
]

export const SEED_VOLUNTEERS = [
  { id: 'v1', name: 'Marie Dubois', phone: '06 12 34 56 78', role: 'Responsable', zonePref: 'buvette' },
  { id: 'v2', name: 'Julien Martin', phone: '06 23 45 67 89', role: 'Bénévole', zonePref: 'accueil' },
  { id: 'v3', name: 'Chloé Bernard', phone: '06 34 56 78 90', role: 'Bénévole', zonePref: 'technique' },
  { id: 'v4', name: 'Pierre Lambert', phone: '06 45 67 89 01', role: 'Bénévole', zonePref: 'restauration' },
  { id: 'v5', name: 'Sophie Moreau', phone: '06 56 78 90 12', role: 'Bénévole', zonePref: 'famille' },
]

// Affectations : zoneId + slotId -> volunteerIds
export const SEED_ASSIGNMENTS = [
  { id: 'a1', zoneId: 'buvette', slotId: 's1', volunteerIds: ['v1', 'v2'] },
  { id: 'a2', zoneId: 'accueil', slotId: 's1', volunteerIds: ['v3'] },
  { id: 'a3', zoneId: 'technique', slotId: 's3', volunteerIds: ['v3'] },
  { id: 'a4', zoneId: 'buvette', slotId: 's4', volunteerIds: ['v1', 'v4'] },
  { id: 'a5', zoneId: 'restauration', slotId: 's6', volunteerIds: ['v4'] },
]

export const SEED_STOCK = [
  { id: 'st1', name: 'Bière pression (fût 30L)', category: 'Boissons', qty: 12, unit: 'fût', threshold: 8, price: 130 },
  { id: 'st2', name: 'Vin rouge bio (btle)', category: 'Boissons', qty: 48, unit: 'btle', threshold: 24, price: 8 },
  { id: 'st3', name: 'Eau plate 1,5L', category: 'Boissons', qty: 30, unit: 'pack', threshold: 40, price: 4 },
  { id: 'st4', name: 'Gobelets réutilisables', category: 'Consommables', qty: 800, unit: 'u', threshold: 500, price: 1 },
  { id: 'st5', name: 'Pain (baguettes)', category: 'Nourriture', qty: 120, unit: 'u', threshold: 100, price: 1.2 },
  { id: 'st6', name: 'Légumes compagnons (cagette)', category: 'Nourriture', qty: 20, unit: 'cagette', threshold: 15, price: 18 },
  { id: 'st7', name: 'T-shirt FDBH', category: 'Merchandising', qty: 80, unit: 'u', threshold: 40, price: 15 },
  { id: 'st8', name: 'Tote bag', category: 'Merchandising', qty: 25, unit: 'u', threshold: 30, price: 8 },
]

// Budget : catégories avec prévu vs. réel (dépenses négatives, recettes positives)
export const SEED_BUDGET = [
  // DÉPENSES
  { id: 'b1', type: 'depense', category: 'Cachets artistes', planned: 22000, actual: 18500 },
  { id: 'b2', type: 'depense', category: 'Technique (son/lumière)', planned: 9000, actual: 8700 },
  { id: 'b3', type: 'depense', category: 'Logistique / location', planned: 6500, actual: 6200 },
  { id: 'b4', type: 'depense', category: 'Communication', planned: 3500, actual: 2100 },
  { id: 'b5', type: 'depense', category: 'Boissons & nourriture', planned: 8000, actual: 4300 },
  { id: 'b6', type: 'depense', category: 'Sécurité & secours', planned: 4000, actual: 3800 },
  { id: 'b7', type: 'depense', category: 'SACEM / assurances', planned: 2994, actual: 2994 },
  { id: 'b8', type: 'depense', category: 'Divers', planned: 1000, actual: 350 },
  // RECETTES (prévisionnelles)
  { id: 'r1', type: 'recette', category: 'Billetterie', planned: 28000, actual: 14200 },
  { id: 'r2', type: 'recette', category: 'Buvette', planned: 18000, actual: 0 },
  { id: 'r3', type: 'recette', category: 'Restauration', planned: 7000, actual: 0 },
  { id: 'r4', type: 'recette', category: 'Subventions', planned: 6000, actual: 6000 },
  { id: 'r5', type: 'recette', category: 'Mécénat / partenaires', planned: 1994, actual: 1500 },
]

// Artistes — statut "validé" (Code Vert) et infos feuille de route.
export const SEED_ARTISTS = [
  {
    id: 'rwan', name: 'R-Wan', headliner: true, status: 'valide',
    genre: 'Rap / Slam', stage: 'Scène principale',
    setDay: '25/07', setStart: '22:30', setEnd: '23:45',
    balanceStart: '18:00', balanceEnd: '19:00',
    catering: 'Repas chaud x4 (dont 1 végé), boissons, loge privative',
    contact: 'management@r-wan.fr',
    notes: "Tête d'affiche — accueil VIP à prévoir.",
  },
  { id: 'pelles', name: 'Les Pelles à Ch\'ni', status: 'valide', genre: 'Folk / Punk', stage: 'Scène principale',
    setDay: '25/07', setStart: '20:30', setEnd: '21:30', balanceStart: '16:00', balanceEnd: '17:00',
    catering: 'Repas x5, boissons locales', contact: 'contact@pellesachni.fr' },
  { id: 'jinin', name: 'Jinin', status: 'valide', genre: 'Chanson', stage: 'Scène principale',
    setDay: '25/07', setStart: '18:30', setEnd: '19:30', balanceStart: '14:00', balanceEnd: '15:00',
    catering: 'Repas x3, thés', contact: 'jinin@artists.fr' },
  { id: 'wakan', name: 'Wakan Tanka', status: 'valide', genre: 'World / Fusion', stage: 'Scène principale',
    setDay: '26/07', setStart: '21:30', setEnd: '22:45', balanceStart: '17:30', balanceEnd: '18:30',
    catering: 'Repas x6 (végé), fruits', contact: 'book@wakantanka.fr' },
  { id: 'ceylon', name: 'Ceylon', status: 'valide', genre: 'Dub / Reggae', stage: 'Scène principale',
    setDay: '26/07', setStart: '19:30', setEnd: '20:45', balanceStart: '15:30', balanceEnd: '16:30',
    catering: 'Repas x4, infusions', contact: 'ceylon@dub.fr' },
  { id: 'rusty', name: 'One Rusty Band', status: 'valide', genre: 'Blues / Rock', stage: 'Scène principale',
    setDay: '26/07', setStart: '17:30', setEnd: '18:30', balanceStart: '14:00', balanceEnd: '15:00',
    catering: 'Repas x3, bières', contact: 'onerustyband@contact.it' },
  { id: 'dj', name: 'DJ (Off-stage)', status: 'valide', genre: 'DJ Set', stage: 'Off-stage / Buvette',
    setDay: '25/07', setStart: '00:00', setEnd: '02:00', balanceStart: '21:00', balanceEnd: '21:30',
    catering: 'Boissons, snack tardif', contact: 'dj@fdbh.fr' },
  // Espace Famille
  { id: 'shuffle', name: 'Hey Shuffle', status: 'valide', genre: 'Jeune public', stage: 'Espace Famille',
    setDay: '26/07', setStart: '14:00', setEnd: '15:00', balanceStart: '12:00', balanceEnd: '12:45',
    catering: 'Repas x2, boissons', contact: 'heyshuffle@famille.fr' },
  { id: 'theatre', name: 'Petit Théâtre de Rue', status: 'valide', genre: 'Théâtre de rue', stage: 'Déambulation',
    setDay: '25/07', setStart: '15:00', setEnd: '16:00', balanceStart: '—', balanceEnd: '—',
    catering: 'Snacks, boissons', contact: 'petittheatre@rue.fr' },
  { id: 'meli', name: 'Méli Malice', status: 'valide', genre: 'Cirque / jonglage', stage: 'Espace Famille',
    setDay: '25/07', setStart: '14:00', setEnd: '15:00', balanceStart: '—', balanceEnd: '—',
    catering: 'Snacks, boissons', contact: 'melimalice@cirque.fr' },
  { id: 'cabinet', name: 'Le Cabinet de Curiosité', status: 'valide', genre: 'Installation', stage: 'Espace Famille',
    setDay: '26/07', setStart: '—', setEnd: '—', balanceStart: '—', balanceEnd: '—',
    catering: 'Boissons', contact: 'cabinet@curiosite.fr' },
]
