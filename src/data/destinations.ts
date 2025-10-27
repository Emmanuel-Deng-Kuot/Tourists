export type Destination = {
  id: number;
  title: string;
  country: string;
  image: any; // require(...) or uri
  rating: number;
  price: number; // numeric price per pax
  description?: string;
  coordinates?: { lat: number; lng: number };
};

const destinations: Destination[] = [
  {
    id: 1,
    title: 'Danau Toba',
    country: 'Indonesia',
    image: require('../../assets/images/danautoba1.jpg'),
    rating: 4.8,
    price: 450000,
    description:
      'Experience the magnificent volcanic lake, traditional Batak culture, and stunning highland scenery.',
    coordinates: { lat: 2.742, lng: 98.877 },
  },
  {
    id: 2,
    title: 'Ngawi Waterfall',
    country: 'Wakanda',
    image: require('../../assets/images/Ngawi.jpg'),
    rating: 4.5,
    price: 350000,
    description: 'A hidden gem with breathtaking cascades and lush jungle trails.',
    coordinates: { lat: -7.476, lng: 111.327 },
  },
  {
    id: 3,
    title: 'Samosir Island',
    country: 'Indonesia',
    image: require('../../assets/images/samosir_island.jpg'),
    rating: 4.7,
    price: 500000,
    description: 'Island adventures and cultural tours in the heart of Lake Toba.',
    coordinates: { lat: 2.746, lng: 98.883 },
  },
];

export default destinations;
