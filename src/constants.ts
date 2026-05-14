import { Resort, Vehicle, Agency, Destination, Review } from './types';

export const RESORTS: Resort[] = [
  {
    id: 'res-1',
    name: 'Azure Waters Houseboat',
    location: 'Alleppey, Kerala',
    pricePerNight: 12000,
    rating: 4.8,
    image: 'https://picsum.photos/seed/kerala/800/600',
    amenities: ['AC', 'On-board Chef', 'Sun Deck'],
    type: 'resort',
    description: 'A traditional Kerala houseboat experience on the serene backwaters.'
  },
  {
    id: 'res-2',
    name: 'Sunset Palms Villa',
    location: 'Calangute, Goa',
    pricePerNight: 15000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/goa/800/600',
    amenities: ['Private Pool', 'Beachfront', 'WiFi'],
    type: 'villa',
    description: 'Luxury villa with a private pool just steps away from the beach.'
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'veh-1',
    name: 'Tempo Traveller (12 Seater)',
    type: 'traveller',
    capacity: 12,
    pricePerDay: 4500,
    image: 'https://picsum.photos/seed/van/800/600',
    hasAC: true,
    withDriver: true,
    rating: 4.9
  },
  {
    id: 'veh-2',
    name: 'Luxury SUV',
    type: 'car',
    capacity: 7,
    pricePerDay: 3500,
    image: 'https://picsum.photos/seed/suv/800/600',
    hasAC: true,
    withDriver: true,
    rating: 4.6
  },
];

export const AGENCIES: Agency[] = [
  {
    id: 'age-1',
    name: 'Keralan Escapes',
    rating: 4.9,
    specialties: ['Backwaters', 'Ayurveda'],
    logo: 'https://picsum.photos/seed/agency1/100/100',
    description: 'Specializing in authentic Kerala experiences.'
  },
  // Add more as needed
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'dest-1',
    name: 'Munnar',
    state: 'Kerala',
    category: 'hill',
    image: 'https://picsum.photos/seed/munnar/800/600',
    description: 'Lush green tea plantations and rolling hills.',
    bestTime: 'September to March',
    attractions: ['Eravikulam National Park', 'Mattupetty Dam', 'Tea Museum']
  },
  {
    id: 'dest-2',
    name: 'Vagator',
    state: 'Goa',
    category: 'beach',
    image: 'https://picsum.photos/seed/goabeach/800/600',
    description: 'Stunning red cliffs and serene beaches.',
    bestTime: 'November to February',
    attractions: ['Chapora Fort', 'Vagator Beach', 'HillTop']
  },
  {
    id: 'dest-3',
    name: 'Hampi',
    state: 'Karnataka',
    category: 'heritage',
    image: 'https://picsum.photos/seed/hampi/800/600',
    description: 'UNESCO World Heritage site with ancient ruins.',
    bestTime: 'October to February',
    attractions: ['Virupaksha Temple', 'Vittala Temple', 'Hampi Bazaar']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Amit Sharma',
    location: 'Delhi',
    rating: 5,
    comment: 'The houseboat stay in Alleppey was magical. SunPath handled everything perfectly!',
    image: 'https://i.pravatar.cc/150?u=amit',
    tripType: 'Family Trip'
  },
  {
    id: 'rev-2',
    name: 'Sneha Rao',
    location: 'Bangalore',
    rating: 5,
    comment: 'Booked a villa in Goa and a 12-seater traveller. Very smooth coordination.',
    image: 'https://i.pravatar.cc/150?u=sneha',
    tripType: 'Friends Getaway'
  }
];
