export interface Resort {
  id: string;
  name: string;
  location: string;
  pricePerNight: number;
  rating: number;
  image: string;
  amenities: string[];
  type: 'resort' | 'homestay' | 'villa';
  description: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'traveller' | 'van' | 'bus' | 'car' | 'taxi';
  capacity: number;
  pricePerDay: number;
  image: string;
  hasAC: boolean;
  withDriver: boolean;
  rating: number;
}

export interface Agency {
  id: string;
  name: string;
  rating: number;
  specialties: string[];
  logo: string;
  description: string;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  category: 'beach' | 'hill' | 'heritage' | 'offbeat';
  image: string;
  description: string;
  bestTime: string;
  attractions: string[];
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  image: string;
  tripType: string;
}

export interface CartItem {
  id: string;
  type: 'resort' | 'vehicle' | 'insurance';
  name: string;
  price: number;
  details: string;
}
