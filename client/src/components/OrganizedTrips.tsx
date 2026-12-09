import { CalendarDays, Check, Download, Eye, Facebook, Heart, MapPin, Search, Send, Share2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { selectReservationTrip } from '@/lib/reservation';

/**
 * Direction artistique : catalogue de voyages premium mais lisible, avec des cartes
 * de format moyen, des affiches visibles dans leur intégralité, l'Orange tropical
 * pour les actions et le Vert lime pour les accents de confirmation.
 */

export type OrganizedTrip = {
  id: string;
  title: string;
  description: string;
  dates: string;
  endDate?: string;
  image: string;
  pdfUrl?: string;
  destination: string;
  price: string;
  highlights: string[];
  featured?: boolean;
};

export function getMoroccoDateKey(date: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Casablanca',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function isTripExpired(trip: Pick<OrganizedTrip, 'endDate'>, now = new Date()) {
  return Boolean(trip.endDate && trip.endDate < getMoroccoDateKey(now));
}

export function matchesTripSearch(trip: OrganizedTrip, query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase('fr-FR');
  if (!normalizedQuery) return true;
  return [trip.title, trip.description, trip.destination, trip.dates, trip.price, ...trip.highlights]
    .join(' ')
    .toLocaleLowerCase('fr-FR')
    .includes(normalizedQuery);
}

export function getTripShareUrl(tripId: string) {
  if (typeof window === 'undefined') return `?voyage=${encodeURIComponent(tripId)}#organized-trips`;
  const url = new URL(window.location.href);
  url.searchParams.set('voyage', tripId);
  url.hash = 'organized-trips';
  return url.toString();
}

const januaryOmrahTrips: OrganizedTrip[] = [
  {
    id: 'omra-janvier-2027-turkish-airlines',
    title: 'Omra janvier 2027 — Turkish Airlines',
    description: 'Programme Omra de janvier 2027 présenté sur l’affiche fournie par Dehbi Voyages, avec plusieurs formules d’hébergement et d’accompagnement.',
    dates: 'Janvier 2027 · dates et détails sur l’affiche',
    image: '/manus-storage/public/omra-janvier-2027-affiche-01_1f5fdccb.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Turkish Airlines', 'Affiche détaillée du programme', 'Formules selon disponibilité', 'Réservation auprès de l’agence'],
  },
  {
    id: 'omra-chaabane-1448-janvier-2027',
    title: 'Omra Chaabane 1448 — Janvier 2027',
    description: 'Programme spirituel Chaabane 1448 présenté dans la nouvelle sélection Omra janvier 2027 de Dehbi Voyages.',
    dates: 'Janvier 2027 · dates et tarifs à confirmer par l’agence',
    image: '/manus-storage/public/omra-janvier-2027-affiche-02_360dc064.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Programme Chaabane 1448', 'Médine et La Mecque selon formule', 'Transport selon programme', 'Accompagnement Dehbi Voyages'],
  },
  {
    id: 'omra-rajab-1448-janvier-2027',
    title: 'Omra Rajab 1448 — Janvier 2027',
    description: 'Séjour Omra Rajab 1448 à découvrir dans l’affiche complète fournie par l’agence, avec plusieurs catégories et prestations.',
    dates: 'Janvier 2027 · dates et détails sur l’affiche',
    image: '/manus-storage/public/omra-janvier-2027-affiche-03_857944bd.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Omra Rajab 1448', 'Plusieurs formules', 'Détails visibles sur l’affiche', 'Réservation auprès de l’agence'],
  },
  {
    id: 'omra-janvier-2027-flynas',
    title: 'Omra janvier 2027 — Flynas',
    description: 'Offre Omra de janvier 2027 avec Flynas, présentée dans la brochure visuelle transmise par Dehbi Voyages.',
    dates: 'Janvier 2027 · dates et disponibilités à confirmer',
    image: '/manus-storage/public/omra-janvier-2027-affiche-04_e2d2edd6.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Flynas', 'Médine et La Mecque', 'Options d’hébergement', 'Accompagnement de l’agence'],
  },
  {
    id: 'omra-nouvelle-annee-2027',
    title: 'Omra nouvelle année — 2027',
    description: 'Programme Omra de nouvelle année présenté dans la série d’affiches Omra janvier 2027 de Dehbi Voyages.',
    dates: 'Janvier 2027 · dates et détails sur l’affiche',
    image: '/manus-storage/public/omra-janvier-2027-affiche-05_072426f6.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Départ 2027', 'Programme spirituel', 'Prestations selon formule', 'Demande de devis disponible'],
  },
  {
    id: 'istanbul-omra-janvier-2027',
    title: 'Istanbul & Omra — Janvier 2027',
    description: 'Voyage combiné Istanbul et Omra présenté dans l’affiche fournie, pour associer découverte culturelle et expérience spirituelle.',
    dates: 'Janvier 2027 · programme et dates sur l’affiche',
    image: '/manus-storage/public/omra-janvier-2027-affiche-06_7faf9ef2.jpeg',
    destination: 'International',
    price: 'Tarif sur demande',
    highlights: ['Istanbul', 'Médine et La Mecque selon programme', 'Circuit combiné', 'Réservation sur demande'],
  },
  {
    id: 'programme-omra-janvier-2027',
    title: 'Programme Omra — Janvier 2027',
    description: 'Une nouvelle formule Omra de janvier 2027 à consulter sur l’affiche complète intégrée à la sélection Dehbi Voyages.',
    dates: 'Janvier 2027 · dates et détails sur l’affiche',
    image: '/manus-storage/public/omra-janvier-2027-affiche-07_bec9329b.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Programme détaillé', 'Formules d’hébergement', 'Transport selon offre', 'Accompagnement agence'],
  },
  {
    id: 'voyage-omra-janvier-2027',
    title: 'Voyage Omra — Janvier 2027',
    description: 'Voyage Omra de janvier 2027 présenté dans la nouvelle collection d’affiches reçue par Dehbi Voyages.',
    dates: 'Janvier 2027 · dates et tarifs à confirmer',
    image: '/manus-storage/public/omra-janvier-2027-affiche-08_9933834e.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Voyage spirituel', 'Médine et La Mecque selon formule', 'Détails sur l’affiche', 'Demande de devis disponible'],
  },
  {
    id: 'circuit-egypte-janvier-2027',
    title: 'Circuit Égypte — Janvier 2027',
    description: 'Circuit culturel en Égypte présent dans l’archive reçue, avec Le Caire, les pyramides et les principales étapes indiquées sur l’affiche.',
    dates: 'Janvier 2027 · programme et disponibilité à confirmer',
    image: '/manus-storage/public/omra-janvier-2027-affiche-09_51344f40.jpeg',
    destination: 'International',
    price: 'Tarif sur demande',
    highlights: ['Le Caire et pyramides', 'Circuit culturel', 'Programme sur affiche', 'Réservation auprès de l’agence'],
  },
  {
    id: 'omra-chaabane-janvier-fevrier-2027',
    title: 'Omra Chaabane 1448 — Janvier / Février 2027',
    description: 'Programme Omra Chaabane 1448 avec les informations détaillées visibles sur l’affiche fournie par Dehbi Voyages.',
    dates: 'Janvier / février 2027 · dates et tarifs à confirmer',
    image: '/manus-storage/public/omra-janvier-2027-affiche-10_be788982.jpeg',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Chaabane 1448', 'Programme spirituel', 'Formules selon disponibilité', 'Accompagnement agence'],
  },
];

export const trips: OrganizedTrip[] = [
  {
    id: 'omra-ramadan-direct-fevrier-2027',
    title: 'Omra Ramadan direct — 04 février 2027',
    description: 'Nouvelle affiche Omra Ramadan direct au départ de Tanger vers Jeddah, avec 4 nuits à Médine, séjour à La Mecque et accompagnement de Dehbi Voyages.',
    dates: 'Du 04 février au 12 mars 2027 · départ direct Tanger–Jeddah',
    endDate: '2027-03-12',
    image: '/manus-storage/public/omra-ramadan-direct-04-fevrier-2027_926ea334.jpeg',
    pdfUrl: '/manus-storage/omra-ramadan-direct-fevrier-2027_defc460e.pdf',
    destination: 'Moyen-Orient',
    price: 'À partir de 26.000 DHS',
    highlights: ['Vols Saudi Arabian Airlines', '04 nuits à Médine', 'La Mecque pour le reste du séjour', 'Départ direct depuis Tanger'],
    featured: true,
  },
  {
    id: 'omra-chaabane-ramadan-direct-fevrier-2027',
    title: 'Omra Chaabane + Ramadan direct — Deux Omra · Février 2027',
    description: 'Séjour spirituel prolongé permettant deux Omra en un seul voyage, avec trajet direct Tanger–Jeddah–Tanger, Médine, La Mecque et plusieurs formules d’hébergement.',
    dates: 'Du 30 janvier au 18 mars 2027 · deux Omra en un seul voyage',
    endDate: '2027-03-18',
    image: '/manus-storage/public/omra-deux-omra-30-janvier-2027_e615c743.jpeg',
    pdfUrl: '/manus-storage/omra-chaabane-ramadan-direct-fevrier-2027_4dead05f.pdf',
    destination: 'Moyen-Orient',
    price: 'À partir de 25.500 DHS',
    highlights: ['Vol Saudia direct Tanger–Jeddah', '04 nuits à Médine', 'Deux Omra dans un seul voyage', 'Transport et accompagnement inclus'],
    featured: true,
  },
  {
    id: 'omra-ramadan-50-jours-2027',
    title: 'Omra Ramadan — 50 jours',
    description: 'Programme Ramadan de 50 jours avec EgyptAir, départ vers Jeddah, 4 nuits à Médine puis hébergement à La Mecque.',
    dates: 'Du 27 janvier au 20 mars 2027 · 50 jours',
    endDate: '2027-03-20',
    image: '/manus-storage/public/omra-ramadan-50-jours-2027_2235c487.jpeg',
    pdfUrl: '/manus-storage/omra-ramadan-50-jours-2027_cc84d65c.pdf',
    destination: 'Moyen-Orient',
    price: 'À partir de 25.300 DHS',
    highlights: ['EgyptAir vers Jeddah', '04 nuits à Médine', 'Hébergement à La Mecque', 'Transport et accompagnement inclus'],
    featured: false,
  },
  {
    id: 'omra-ramadan-direct-02-fevrier-2027',
    title: 'Omra Ramadan direct — 02 février 2027',
    description: 'Programme Omra Ramadan direct au départ de Tanger, avec Médine, La Mecque et les prestations indiquées sur la nouvelle affiche Dehbi Voyages.',
    dates: 'Du 02 au 16 février 2027 · départ direct Tanger–Jeddah',
    endDate: '2027-03-16',
    image: '/manus-storage/public/omra-ramadan-direct-02-fevrier-2027_c25daa1d.jpeg',
    destination: 'Moyen-Orient',
    price: 'À partir de 25.500 DHS',
    highlights: ['Vols Saudi Arabian Airlines', '04 nuits à Médine', 'La Mecque pour le reste du séjour', 'Départ direct depuis Tanger'],
    featured: false,
  },
  {
    id: 'omra-ramadan-trois-departs-2027',
    title: 'Omra Ramadan — Trois départs 2027',
    description: 'Programme Omra Ramadan avec trois départs au choix, vols Qatar Airways ou Emirates, 4 nuits à Médine et séjour à La Mecque.',
    dates: 'Départs les 01, 03 et 07 février 2027 · retours en mars 2027',
    endDate: '2027-03-14',
    image: '/manus-storage/public/omra-ramadan-trois-departs-2027_df2dc330.jpeg',
    destination: 'Moyen-Orient',
    price: 'À partir de 23.900 DHS',
    highlights: ['Qatar Airways et Emirates', '04 nuits à Médine', 'Hébergement à La Mecque', 'Trois départs au choix'],
    featured: false,
  },
  {
    id: 'vietnam-merveilles-decembre-2026',
    title: 'Merveilles du Vietnam — Décembre 2026',
    description: 'Circuit de 12 nuits et 13 jours entre Hô Chi Minh, Da Nang, Hoi An, Hanoi, Sapa et la baie d’Ha Long.',
    dates: 'Du 05 au 18 décembre 2026 · 12 nuits / 13 jours',
    endDate: '2026-12-18',
    image: '/manus-storage/vietnam-merveilles-decembre-2026_ca778f27.jpg',
    pdfUrl: '/manus-storage/vietnam-merveilles-decembre-2026_4200e2f0.pdf',
    destination: 'International',
    price: 'À partir de 27.900 DHS',
    highlights: ['Turkish Airlines', 'Hô Chi Minh, Da Nang et Hanoi', 'Baie d’Ha Long et Sapa', 'Hôtels et visites inclus'],
    featured: false,
  },
  {
    id: 'istanbul-novembre-decembre-2026',
    title: 'Istanbul — Novembre / Décembre 2026',
    description: 'Séjour de 7 nuits et 8 jours à Istanbul avec Royal Air Maroc, journées libres, options Bosphore, Bursa et Îles des Princesses.',
    dates: 'Départs du 06 novembre 2026 au 01 janvier 2027 · 7 nuits / 8 jours',
    endDate: '2027-01-01',
    image: '/manus-storage/istanbul-novembre-decembre-2026_79700b5b.jpg',
    pdfUrl: '/manus-storage/istanbul-novembre-decembre-2026_bc86a0dc.pdf',
    destination: 'International',
    price: 'À partir de 8.090 DHS',
    highlights: ['Royal Air Maroc', '07 nuits à Istanbul', 'Petit-déjeuner inclus', 'Bosphore, Bursa et transferts selon programme'],
    featured: false,
  },
  {
    id: 'istanbul-nouvel-an-2026-2027',
    title: 'Istanbul — Nouvel An 2026 / 2027',
    description: 'Séjour de 7 nuits et 8 jours à Istanbul, avec vols Royal Air Maroc ou Turkish Airlines, hébergement avec petit-déjeuner et excursions optionnelles au Bosphore, à Sapanca, Masukiye et aux Îles des Princesses.',
    dates: 'Du 25/12/2026 au 01/01/2027 — 7 nuits / 8 jours',
    endDate: '2027-01-01',
    image: '/manus-storage/public/istanbul-nouvel-an-2026-2027_96dc06fc.jpeg',
    destination: 'International',
    price: 'À partir de 9.900 DHS',
    highlights: ['Royal Air Maroc ou Turkish Airlines', '07 nuits à Istanbul', 'Petit-déjeuner inclus', 'Excursions et visites optionnelles'],
    featured: false,
  },
  {
    id: 'omra-rajab-24-dec-2026-6-jan-2027',
    title: 'Omra Rajab 1448 — Économique · Décembre 2026',
    description: 'Omra de 13 nuits avec départ de Casablanca vers Médine via Jeddah, 4 nuits à Médine et 9 nuits à La Mecque, avec plusieurs formules d’hébergement.',
    dates: 'Du 24/12/2026 au 06/01/2027 — 13 nuits',
    endDate: '2027-01-06',
    image: '/manus-storage/public/omra-rajab-24-dec-2026-6-jan-2027_4ed9fde0.jpeg',
    destination: 'Moyen-Orient',
    price: 'À partir de 15.700 DHS',
    highlights: ['Saudia via Jeddah', '04 nuits à Médine', '09 nuits à La Mecque', 'Formules économique et touristique'],
    featured: false,
  },
  {
    id: 'omra-rajab-direct-24-dec-2026-6-jan-2027',
    title: 'Omra Rajab 1448 — Direct Tanger · Décembre 2026',
    description: 'Omra directe de 14 nuits au départ de Tanger vers Médine, avec retour de Jeddah vers Tanger et plusieurs formules d’hébergement à Médine et La Mecque.',
    dates: 'Du 24/12/2026 au 06/01/2027 — 14 nuits',
    endDate: '2027-01-06',
    image: '/manus-storage/public/omra-rajab-direct-24-dec-2026-6-jan-2027_afa9552d.jpeg',
    destination: 'Moyen-Orient',
    price: 'À partir de 17.000 DHS',
    highlights: ['Départ direct depuis Tanger', '04 nuits à Médine', '10 nuits à La Mecque', 'Transport et accompagnement inclus'],
    featured: false,
  },
  {
    id: 'omra-rajab-11-24-dec-2026',
    title: 'Omra Rajab 1448 — Décembre 2026',
    description: 'Séjour de 13 nuits avec vol direct Royal Air Maroc depuis Casablanca vers Médine, 4 nuits à Médine et 9 nuits à La Mecque, avec formules économique, moyenne et touristique.',
    dates: 'Du 11/12/2026 au 24/12/2026 — 13 nuits',
    endDate: '2026-12-24',
    image: '/manus-storage/public/omra-rajab-11-24-dec-2026_2608e66c.jpeg',
    destination: 'Moyen-Orient',
    price: 'À partir de 17.900 DHS',
    highlights: ['Royal Air Maroc direct', '04 nuits à Médine', '09 nuits à La Mecque', 'Formules selon budget'],
    featured: false,
  },
  {
    id: 'omratan-rabat-dec-2026-jan-2027',
    title: 'Deux Omra en un voyage — Rajab 1448',
    description: 'Deux départs pour réaliser deux Omra au même voyage, avec départs depuis Rabat vers Jeddah, étapes à Médine et La Mecque et formules économiques ou touristiques.',
    dates: 'Départ 1 : 19/12/2026–02/01/2027 · Départ 2 : 26/12/2026–09/01/2027',
    endDate: '2027-01-09',
    image: '/manus-storage/public/omratan-rabat-dec-2026-jan-2027_f2e7c22d.jpeg',
    destination: 'Moyen-Orient',
    price: 'À partir de 13.900 DHS',
    highlights: ['Deux Omra dans un seul voyage', 'Départs depuis Rabat', 'Médine et La Mecque', 'Vol Flynas et accompagnement'],
    featured: false,
  },
  {
    id: 'omra-saoudia-15-28-dec-2026',
    title: 'Omra directe Saudia — Décembre 2026',
    description: 'Programme direct avec Saudia vers Médine, 5 nuits à Médine et 8 nuits à La Mecque, avec hébergements et transferts inclus selon la formule choisie.',
    dates: 'Du 15/12/2026 au 28/12/2026 — 13 nuits',
    endDate: '2026-12-28',
    image: '/manus-storage/public/omra-saoudia-15-28-dec-2026_68ee1b6f.jpeg',
    destination: 'Moyen-Orient',
    price: 'À partir de 17.500 DHS',
    highlights: ['Vol Saudia direct', '05 nuits à Médine', '08 nuits à La Mecque', 'Hôtels et transferts inclus'],
    featured: false,
  },
  {
    id: 'omra-ramadan-fevrier-2027',
    title: 'Omra Ramadan 1448 — Février 2027',
    description: 'Programme prioritaire Dehbi Voyages avec trajet direct Tanger–Jeddah–Tanger, 4 nuits à Médine puis séjour à La Mecque, vols Saudia et accompagnement de l’agence.',
    dates: 'Du 25 Chaabane au 08 Chawwal 1448 H · Février 2027',
    endDate: '2026-11-09',
    image: '/manus-storage/omra-ramadan-fevrier-2027_0dd87373.jpg',
    pdfUrl: '/manus-storage/omra-ramadan-fevrier-2027_f7f34824.pdf',
    destination: 'Moyen-Orient',
    price: 'À partir de 25.500 DHS',
    highlights: ['Vol Saudia direct depuis Tanger', '4 nuits à Médine', 'La Mecque pour le reste du séjour', 'Transport et accompagnement inclus'],
    featured: false,
  },
  {
    id: 'omra-chaabane-ramadan-fevrier-2027',
    title: 'Omra Chaabane + Ramadan 1448 — Février 2027',
    description: 'Un séjour spirituel prolongé entre Chaabane et Ramadan, avec trajet direct Tanger–Jeddah–Tanger, Médine, La Mecque et plusieurs niveaux d’hébergement.',
    dates: 'Du 22 Chaabane au 10 Chawwal 1448 H · Février 2027',
    endDate: '2026-11-09',
    image: '/manus-storage/omra-chaabane-ramadan-fevrier-2027_cdd84011.jpg',
    pdfUrl: '/manus-storage/omra-chaabane-ramadan-fevrier-2027_6cd311b1.pdf',
    destination: 'Moyen-Orient',
    price: 'À partir de 25.500 DHS',
    highlights: ['Vol Saudia direct depuis Tanger', 'Médine et La Mecque', '3 programmes au choix', 'Transport et accompagnement inclus'],
    featured: false,
  },
  {
    id: 'istanbul-septembre-2026-prodv26',
    title: 'Istanbul — Départs septembre 2026',
    description: 'Un séjour de 8 jours et 7 nuits à Istanbul avec Royal Air Maroc, hébergement avec petit-déjeuner et transferts aéroport-hôtel.',
    dates: 'Départs les 5, 12, 18 et 26 septembre 2026 — 7 nuits / 8 jours',
    endDate: '2026-09-30',
    image: '/manus-storage/istanbul-septembre-2026-prodv26_c2c25ab3.jpg',
    pdfUrl: '/manus-storage/istanbul-septembre-2026-prodv26_3af7850b.pdf',
    destination: 'International',
    price: 'À partir de 7.800 DHS',
    highlights: ['Royal Air Maroc', '7 nuits à Istanbul', 'Petit-déjeuner inclus', 'Transferts inclus'],
  },
  {
    id: 'istanbul-octobre-2026-prodv26',
    title: 'Istanbul — Octobre 2026 · Programme actualisé',
    description: 'Une escapade culturelle de 8 jours et 7 nuits entre visites guidées, journées libres, Bosphore et options Bursa ou les Îles des Princesses.',
    dates: 'Départs les 03, 10, 17, 24 et 30 octobre 2026 — 7 nuits / 8 jours',
    endDate: '2026-11-06',
    image: '/manus-storage/istanbul-octobre-2026-prodv26_e8cddea2.jpg',
    pdfUrl: '/manus-storage/istanbul-octobre-2026-prodv26_8c6da6b3.pdf',
    destination: 'International',
    price: 'À partir de 7.550 DHS',
    highlights: ['Royal Air Maroc', '7 nuits avec petit-déjeuner', 'Bosphore et visites guidées', 'Transferts aéroport inclus'],
  },
  {
    id: 'omra-istanbul-decembre-2026-mns',
    title: 'Omra avec Istanbul — Décembre 2026',
    description: 'Un programme spirituel de 15 nuits avec 4 nuits à Istanbul, 6 nuits à La Mecque et 4 nuits à Médine, selon le visuel fourni par l’agence.',
    dates: 'Du 05/12 au 19/12/2026 — 14 nuits / 15 jours',
    endDate: '2026-12-19',
    image: '/manus-storage/omra-istanbul-decembre-2026-mns_128c496f.jpg',
    destination: 'Moyen-Orient',
    price: 'À partir de 16.500 DHS',
    highlights: ['Turkish Airlines', '4 nuits à Istanbul', '6 nuits à La Mecque', '4 nuits à Médine'],
  },
  {
    id: 'omra-rajab-decembre-2026-mns',
    title: 'Omra Rajab — Décembre 2026',
    description: 'Un séjour spirituel de 13 nuits entre Médine et La Mecque, avec vol direct Royal Air Maroc depuis Casablanca et formules économiques, moyennes ou touristiques.',
    dates: 'Du 11/12 au 24/12/2026 — 13 nuits / 14 jours',
    endDate: '2026-12-24',
    image: '/manus-storage/omra-rajab-decembre-2026-mns_ea8716bf.jpg',
    destination: 'Moyen-Orient',
    price: 'À partir de 17.900 DHS',
    highlights: ['Royal Air Maroc', '4 nuits à Médine', '9 nuits à La Mecque', 'Formules selon budget'],
  },
  {
    id: 'omra-hajj-sur-mesure-prodv26',
    title: 'Omra & Hajj — Programmes sur mesure',
    description: 'Des programmes spirituels organisés selon vos besoins, avec accompagnement de l’agence et solutions de transport adaptées.',
    dates: 'Dates selon vos envies — programme sur demande',
    image: '/manus-storage/omra-hajj-sur-mesure-prodv26_5997948f.jpg',
    pdfUrl: '/manus-storage/omra-hajj-sur-mesure-prodv26_1884b0fc.pdf',
    destination: 'Moyen-Orient',
    price: 'Tarif sur demande',
    highlights: ['Hôtels et visas adaptés', 'Transferts confortables', 'Accompagnement religieux', 'Service client 24 h / 24'],
  },
  {
    id: 'omra-kuala-lumpur-septembre-2026-prodv26',
    title: 'Omra avec Kuala Lumpur',
    description: 'Une Omra avec escale de découverte à Kuala Lumpur, hébergement et sorties offertes dans la capitale malaisienne.',
    dates: 'Du 06/09 au 19/09/2026 — 13 nuits / 14 jours',
    endDate: '2026-09-19',
    image: '/manus-storage/omra-kuala-lumpur-septembre-2026-prodv26_552397a5.jpg',
    pdfUrl: '/manus-storage/omra-kuala-lumpur-septembre-2026-prodv26_6a73674a.pdf',
    destination: 'Moyen-Orient',
    price: 'À partir de 25.800 DHS',
    highlights: ['Saudia', '5 nuits à Kuala Lumpur', '7 nuits à La Mecque', 'Sorties offertes à Kuala Lumpur'],
  },
  {
    id: 'deux-omra-etihad-2026-prodv26',
    title: 'Deux Omra en un voyage',
    description: 'Un parcours spirituel avec Etihad via Abu Dhabi, deux étapes à La Mecque et un séjour à Médine.',
    dates: 'Du 16/09 au 04/10/2026 — 18 nuits / 19 jours',
    endDate: '2026-10-04',
    image: '/manus-storage/deux-omra-etihad-2026-prodv26_c949e249.jpg',
    pdfUrl: '/manus-storage/deux-omra-etihad-2026-prodv26_1812acc2.pdf',
    destination: 'Moyen-Orient',
    price: 'À partir de 13.900 DHS',
    highlights: ['Etihad via Abu Dhabi', '7 + 4 + 7 nuits', 'Hôtels selon formule', 'Transferts en Arabie Saoudite'],
  },
  {
    id: 'omra-direct-tanger-novembre-2026',
    title: 'Omra directe Tanger — Novembre 2026',
    description: 'Voyage Omra direct au départ de Tanger vers Jeddah, avec étapes à Médine et La Mecque, vols Saudia et accompagnement de l’agence.',
    dates: 'Départ 1 : 29/10–11/11 · Départ 2 : 12/11–25/11/2026',
    endDate: '2026-11-25',
    image: '/manus-storage/omra-direct-tanger-novembre-2026_09dae7dc.jpg',
    destination: 'Moyen-Orient',
    price: 'À partir de 15.800 DHS',
    highlights: ['Vol direct Saudia depuis Tanger', 'Médine et La Mecque', 'Hôtels 5 étoiles disponibles', 'Visa, transport et accompagnement inclus'],
  },
  {
    id: 'cairo-omra-octobre-2026',
    title: 'Le Caire & Omra — Octobre 2026',
    description: 'Un programme spirituel et culturel de 16 jours combinant la découverte du Caire et une Omra à Médine et La Mecque, au départ de Casablanca.',
    dates: 'Du 16/10 au 31/10/2026 — 16 jours',
    endDate: '2026-10-31',
    image: '/manus-storage/cairo-omra-octobre-2026_95cae2a7.jpg',
    destination: 'Moyen-Orient',
    price: 'À partir de 19.500 DHS',
    highlights: ['Départ et retour depuis Casablanca', '4 jours au Caire', 'Médine et La Mecque', 'Formules économique, moyenne ou touristique'],
  },
  {
    id: 'punta-cana-ete-2026-prodv26',
    title: 'Punta Cana — Été 2026',
    description: 'Un séjour caribéen tout compris entre plages, détente et activités, avec départs garantis pendant la saison estivale.',
    dates: 'Départs garantis juillet, août et septembre 2026 — dates selon disponibilité',
    endDate: '2026-09-30',
    image: '/manus-storage/punta-cana-ete-2026-prodv26_fe7b5e04.jpg',
    pdfUrl: '/manus-storage/punta-cana-ete-2026-prodv26_1d7f4f1f.pdf',
    destination: 'International',
    price: 'À partir de 15.000 DHS',
    highlights: ['Départs depuis Casablanca', 'Formule tout compris', 'Hôtel et transferts', 'Confirmation immédiate'],
  },
  {
    id: 'ouzbekistan-istanbul-mai-2027-prodv26',
    title: 'Ouzbékistan & Istanbul — Route de la soie',
    description: 'Un circuit culturel entre Tachkent, Samarcande, Boukhara et Istanbul, avec guide arabophone et visites au programme.',
    dates: 'Du 16/05 au 30/05/2027 — 13 nuits / 14 jours',
    endDate: '2027-05-30',
    image: '/manus-storage/ouzbekistan-istanbul-mai-2027-prodv26_a99938e0.jpg',
    pdfUrl: '/manus-storage/ouzbekistan-istanbul-mai-2027-prodv26_0ce2ac9f.pdf',
    destination: 'International',
    price: 'À partir de 23.900 DHS',
    highlights: ['Hôtels 4 et 5 étoiles', 'Petit-déjeuner inclus', 'Guide arabophone', 'Visites de Tachkent et Samarcande'],
  },
  {
    id: 'dakhla-lagon-dunes-prodv26',
    title: 'Dakhla — Lagon & dunes',
    description: 'Une escapade marocaine de 5 jours entre lagon turquoise, dunes et océan, avec pension complète et accompagnement agence.',
    dates: '5 jours / 4 nuits — dates sur demande',
    image: '/manus-storage/dakhla-lagon-dunes-prodv26_0c665fb4.jpg',
    pdfUrl: '/manus-storage/dakhla-lagon-dunes-prodv26_2d9123ca.pdf',
    destination: 'Maroc',
    price: 'À partir de 5.900 DHS',
    highlights: ['Vol Royal Air Maroc', 'Pension complète', 'Transferts à Dakhla', 'Pack visites en option'],
  },
  ...januaryOmrahTrips,
];

export default function OrganizedTrips() {
  const [catalogTrips, setCatalogTrips] = useState<OrganizedTrip[]>(trips);
  const [selectedDetails, setSelectedDetails] = useState<OrganizedTrip | null>(null);
  const [selectedFilter, setSelectedFilter] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [showExpired, setShowExpired] = useState(false);
  const [copiedTripId, setCopiedTripId] = useState<string | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = window.localStorage.getItem('dehbi-voyages-favorites');
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let isCurrent = true;
    fetch('/api/trips')
      .then((response) => response.ok ? response.json() as Promise<OrganizedTrip[]> : Promise.reject(new Error('catalog_unavailable')))
      .then((remoteTrips) => {
        if (isCurrent && Array.isArray(remoteTrips) && remoteTrips.length > 0) {
          const mergedTrips = new Map(trips.map((trip) => [trip.id, trip]));
          remoteTrips.forEach((trip) => {
            // Les offres définies dans le catalogue livré restent prioritaires ;
            // l’API complète uniquement les programmes ajoutés côté base.
            if (!mergedTrips.has(trip.id)) mergedTrips.set(trip.id, trip);
          });
          setCatalogTrips(Array.from(mergedTrips.values()));
        }
      })
      .catch(() => {
        // Le catalogue intégré reste disponible si l’API est momentanément indisponible.
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem('dehbi-voyages-favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    if (!selectedDetails) return;
    const previousOverflow = document.body.style.overflow;
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedDetails(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeWithEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeWithEscape);
    };
  }, [selectedDetails]);

  const toggleFavorite = (tripId: string) => {
    setFavoriteIds((current) => current.includes(tripId) ? current.filter((id) => id !== tripId) : [...current, tripId]);
  };

  const expiredTrips = catalogTrips.filter((trip) => isTripExpired(trip));
  const visibleTrips = showExpired ? catalogTrips : catalogTrips.filter((trip) => !isTripExpired(trip));
  const destinations = ['Tous', ...Array.from(new Set(visibleTrips.map((trip) => trip.destination)))];
  const filteredByDestination = selectedFilter === 'Tous'
    ? visibleTrips
    : visibleTrips.filter((trip) => trip.destination === selectedFilter);
  const filteredTrips = filteredByDestination.filter((trip) => matchesTripSearch(trip, searchQuery));

  const shareTrip = async (trip: OrganizedTrip) => {
    const shareUrl = getTripShareUrl(trip.id);
    const shareData = { title: trip.title, text: `${trip.title} · ${trip.price}`, url: shareUrl };
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedTripId(trip.id);
      window.setTimeout(() => setCopiedTripId((current) => current === trip.id ? null : current), 1800);
    } catch {
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="organized-trips"
      className="relative py-16 md:py-20"
      style={{
        backgroundImage: 'url(/manus-storage/public/organized-trips-pixel-nature_4eb7323e.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-slate-950/55" aria-hidden="true" />
      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center text-white">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-[#6BFF42]">Sélection Dehbi Voyages</p>
          <h2 className="mb-4 font-['Playfair_Display'] text-4xl font-bold md:text-5xl">Voyages Organisés</h2>
          <p className="text-base leading-7 text-white/80 md:text-lg">Découvrez les nouvelles offres internationales, spirituelles et culturelles dans un format clair et confortable.</p>
        </div>

        <div className="mx-auto mb-5 flex max-w-2xl items-center gap-3 rounded-2xl border border-white/20 bg-white/95 px-4 py-3 shadow-xl shadow-black/15">
          <Search size={19} className="shrink-0 text-[#d86d2d]" aria-hidden="true" />
          <label htmlFor="organized-trip-search" className="sr-only">Rechercher une offre</label>
          <input
            id="organized-trip-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Rechercher une destination, une date ou une offre…"
            className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-500"
          />
          {searchQuery && <button type="button" onClick={() => setSearchQuery('')} className="rounded-full p-1 text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#FF8C42]" aria-label="Effacer la recherche"><X size={16} aria-hidden="true" /></button>}
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3" aria-label="Filtrer les voyages par destination">
          {destinations.map((destination) => (
            <button
              key={destination}
              type="button"
              onClick={() => setSelectedFilter(destination)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#6BFF42] focus:ring-offset-2 focus:ring-offset-slate-950 ${selectedFilter === destination ? 'bg-[#FF8C42] text-white' : 'bg-white/90 text-slate-800 hover:bg-white'}`}
            >
              {destination}
            </button>
          ))}
          {expiredTrips.length > 0 && (
            <button
              type="button"
              aria-pressed={showExpired}
              onClick={() => setShowExpired((current) => !current)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#6BFF42] focus:ring-offset-2 focus:ring-offset-slate-950 ${showExpired ? 'bg-[#10213f] text-white' : 'bg-white/90 text-slate-800 hover:bg-white'}`}
            >
              {showExpired ? 'Masquer les expirés' : `Afficher les expirés (${expiredTrips.length})`}
            </button>
          )}
        </div>

        {showExpired && expiredTrips.length > 0 && (
          <div className="mx-auto mb-8 max-w-4xl rounded-2xl border border-[#FFD27A]/60 bg-[#10213f]/90 px-5 py-4 text-center text-white shadow-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD27A]">Archives des programmes expirés</p>
            <p className="mt-1 text-sm text-white/80">Ces offres sont conservées pour consultation. Elles ne sont plus proposées comme départs actuels.</p>
          </div>
        )}

        {filteredTrips.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/20 bg-slate-950/70 px-6 py-10 text-center text-white shadow-xl shadow-black/20" role="status">
            <Search size={28} className="mx-auto mb-4 text-[#FF8C42]" aria-hidden="true" />
            <h3 className="font-['Playfair_Display'] text-2xl font-bold">Aucune offre trouvée</h3>
            <p className="mt-2 text-sm leading-6 text-white/75">Essayez une autre destination, une autre date ou un mot-clé.</p>
            <button type="button" onClick={() => { setSearchQuery(''); setSelectedFilter('Tous'); }} className="mt-5 rounded-xl bg-[#FF8C42] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#eb7330] focus:outline-none focus:ring-2 focus:ring-[#6BFF42] focus:ring-offset-2 focus:ring-offset-slate-950">Réinitialiser la recherche</button>
          </div>
        ) : (
          <div className="mx-auto grid max-w-[1500px] gap-4 sm:grid-cols-2 md:grid-cols-4 2xl:grid-cols-5">
          {filteredTrips.map((trip) => (
            <article key={trip.id} className={`relative overflow-hidden rounded-xl bg-white shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:shadow-xl ${trip.featured ? 'ring-2 ring-[#FFB347] shadow-[0_0_26px_rgba(255,179,71,0.42)] motion-safe:animate-[featuredGlow_3s_ease-in-out_infinite]' : ''}`}>
              {trip.featured && <div className="absolute inset-x-0 top-0 z-20 bg-gradient-to-r from-[#FF8C42] via-[#FFD166] to-[#FF8C42] px-4 py-2 text-center text-xs font-black uppercase tracking-[0.18em] text-[#10213f]">Programme prioritaire</div>}
              {showExpired && isTripExpired(trip) && <div className="absolute right-3 top-3 z-30 rounded-full bg-slate-950/85 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#FFD27A] shadow-lg">Programme archivé</div>}
              <div className={`group relative h-52 w-full bg-[#f6f1e8] md:h-56 ${trip.featured ? 'pt-7' : ''}`}>
                <button type="button" className="absolute inset-0 block h-full w-full" onClick={() => setSelectedDetails(trip)} aria-label={`Voir les détails de ${trip.title}`}>
                  <img src={trip.image} alt={`Affiche du voyage ${trip.title}`} className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-bold text-white"><MapPin size={13} aria-hidden="true" />{trip.destination}</span>
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-900 opacity-0 transition group-hover:opacity-100"><Eye size={14} aria-hidden="true" />Voir détail</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(trip.id)}
                  aria-pressed={favoriteIds.includes(trip.id)}
                  aria-label={favoriteIds.includes(trip.id) ? `Retirer ${trip.title} des favoris` : `Ajouter ${trip.title} aux favoris`}
                  title={favoriteIds.includes(trip.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                  className={`absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full shadow-lg backdrop-blur transition active:scale-90 focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:ring-offset-2 ${favoriteIds.includes(trip.id) ? 'bg-[#FF8C42] text-white' : 'bg-white/90 text-[#10213f] hover:bg-white'}`}
                >
                  <Heart size={20} fill={favoriteIds.includes(trip.id) ? 'currentColor' : 'none'} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>

              <div className="p-3.5">
                <h3 className="min-h-[3rem] font-['Playfair_Display'] text-xl font-bold leading-tight text-slate-900">{trip.title}</h3>
                <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">{trip.description}</p>
                <div className="mt-3 flex items-start gap-1.5 text-xs font-semibold text-[#d86d2d]"><CalendarDays size={15} className="mt-0.5 shrink-0" aria-hidden="true" /><span>{trip.dates}</span></div>
                <p className="mt-2 text-base font-extrabold text-[#10213f]">{trip.price}</p>

                <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px] text-slate-600">
                  {trip.highlights.map((highlight) => <li key={highlight} className="flex items-start gap-1.5"><span className="mt-0.5 text-[#5bba39]">✓</span><span>{highlight}</span></li>)}
                </ul>

                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  <button type="button" onClick={() => setSelectedDetails(trip)} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FF8C42] px-2 py-2.5 text-xs font-bold text-white transition hover:bg-[#eb7330] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:ring-offset-2"><Eye size={14} aria-hidden="true" />Voir détail</button>
                  <button type="button" onClick={() => selectReservationTrip(trip.title)} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2E7D32] px-2 py-2.5 text-xs font-bold text-white transition hover:bg-[#256628] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#6BFF42] focus:ring-offset-2"><Send size={14} aria-hidden="true" />Demander un devis</button>
                  {trip.pdfUrl ? (
                    <a href={trip.pdfUrl} download={`${trip.id}.pdf`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#5ecb3b] px-2 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-[#79df58] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#6BFF42] focus:ring-offset-2"><Download size={14} aria-hidden="true" />Télécharger</a>
                  ) : (
                    <span className="inline-flex items-center justify-center rounded-xl bg-slate-100 px-3 py-3 text-center text-xs font-bold text-slate-500">Brochure à venir</span>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200 pt-3">
                  <span className="text-xs font-semibold text-slate-500">Partager cette offre</span>
                  <div className="flex items-center gap-1.5">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${trip.title} · ${getTripShareUrl(trip.id)}`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Partager ${trip.title} sur WhatsApp`} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"><Send size={15} aria-hidden="true" /></a>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getTripShareUrl(trip.id))}`} target="_blank" rel="noopener noreferrer" aria-label={`Partager ${trip.title} sur Facebook`} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#1877F2] focus:ring-offset-2"><Facebook size={15} aria-hidden="true" /></a>
                    <button type="button" onClick={() => shareTrip(trip)} aria-label={copiedTripId === trip.id ? 'Lien copié' : `Partager ou copier le lien de ${trip.title}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#10213f] text-white transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#10213f] focus:ring-offset-2">{copiedTripId === trip.id ? <Check size={15} aria-hidden="true" /> : <Share2 size={15} aria-hidden="true" />}</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
          </div>
        )}
      </div>

      {selectedDetails && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4" role="dialog" aria-modal="true" aria-labelledby="organized-trip-dialog-title" onClick={() => setSelectedDetails(null)}>
          <div className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl md:p-5" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setSelectedDetails(null)} className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/80 text-white transition hover:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-[#FF8C42]" aria-label="Fermer les détails"><X size={20} aria-hidden="true" /></button>
            <img src={selectedDetails.image} alt={`Détails du voyage ${selectedDetails.title}`} className="mx-auto max-h-[78vh] w-auto max-w-full rounded-xl object-contain" />
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4 md:px-4">
              <div><h3 id="organized-trip-dialog-title" className="font-['Playfair_Display'] text-2xl font-bold text-slate-900">{selectedDetails.title}</h3><p className="mt-1 text-sm text-slate-600">{selectedDetails.dates}</p></div>
              <button type="button" onClick={() => { setSelectedDetails(null); selectReservationTrip(selectedDetails.title); }} className="inline-flex items-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#256628] focus:outline-none focus:ring-2 focus:ring-[#6BFF42]"><Send size={16} aria-hidden="true" />Demander un devis</button>
              {selectedDetails.pdfUrl ? (
                <a href={selectedDetails.pdfUrl} download={`${selectedDetails.id}.pdf`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#FF8C42] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#eb7330]"><Download size={16} aria-hidden="true" />Télécharger le PDF</a>
              ) : (
                <span className="inline-flex items-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-500">Brochure PDF à venir</span>
              )}
            </div>
            {selectedDetails.pdfUrl && (
              <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-inner" aria-labelledby="organized-trip-brochure-preview-title">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-4 py-3">
                  <div>
                    <h4 id="organized-trip-brochure-preview-title" className="text-sm font-extrabold text-slate-900">Aperçu de la brochure</h4>
                    <p className="mt-0.5 text-xs text-slate-600">La brochure est affichée en JPEG pour un chargement fiable. Le PDF reste disponible au téléchargement.</p>
                  </div>
                  <a href={selectedDetails.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-[#2E7D32] underline-offset-2 hover:underline">Ouvrir en grand</a>
                </div>
                <div className="flex max-h-[62vh] justify-center overflow-auto bg-[#f6f1e8] p-3 md:p-5">
                  <img src={selectedDetails.image} alt={`Aperçu JPEG de la brochure ${selectedDetails.title}`} className="h-auto max-h-[58vh] w-auto max-w-full rounded-lg object-contain shadow-md" loading="lazy" />
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
