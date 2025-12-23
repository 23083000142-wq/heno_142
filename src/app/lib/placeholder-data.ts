import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id) as ImagePlaceholder;

export type Motorcycle = {
  id: string;
  name: string;
  pricePerDay: number;
  status: 'Available' | 'Rented';
  image: ImagePlaceholder;
  type: 'Scooter' | 'Sport' | 'Cruiser' | 'Adventure';
  description: string;
  features: string[];
};

export const motorcycles: Motorcycle[] = [
  {
    id: '1',
    name: 'Yamaha NMAX 155',
    pricePerDay: 35,
    status: 'Available',
    image: getImage('moto1'),
    type: 'Scooter',
    description: 'A premium scooter offering a comfortable ride and modern features. Perfect for city cruising and daily commutes.',
    features: ['ABS', 'Keyless Start', 'Digital Display', '23L Storage'],
  },
  {
    id: '2',
    name: 'Honda CBR250RR',
    pricePerDay: 55,
    status: 'Available',
    image: getImage('moto2'),
    type: 'Sport',
    description: 'Experience the thrill of the track with this lightweight sport bike. Exceptional handling and performance.',
    features: ['Quick Shifter', 'Ride-by-Wire', 'LED Lighting', 'Dual Exhaust'],
  },
  {
    id: '3',
    name: 'Kawasaki Vulcan S',
    pricePerDay: 60,
    status: 'Rented',
    image: getImage('moto3'),
    type: 'Cruiser',
    description: 'Not your average cruiser. The Vulcan S is geared to fit a wide range of riders and inspires confidence.',
    features: ['Ergo-Fit', 'Adjustable Footpegs', 'Parallel-Twin Engine', 'ABS'],
  },
  {
    id: '4',
    name: 'BMW G 310 GS',
    pricePerDay: 65,
    status: 'Available',
    image: getImage('moto4'),
    type: 'Adventure',
    description: 'Spontaneous, and ready for any challenge. Conquer the urban jungle and the great outdoors.',
    features: ['Luggage Rack', 'Ride-by-Wire', 'LED Headlight', 'Spoke Wheels'],
  },
  {
    id: '5',
    name: 'Vespa Primavera 150',
    pricePerDay: 40,
    status: 'Available',
    image: getImage('moto5'),
    type: 'Scooter',
    description: 'Iconic style meets modern technology. Enjoy a timeless ride with the agility and charm of a Vespa.',
    features: ['i-get Engine', '12" Wheels', 'LED Lighting', 'Classic Design'],
  },
  {
    id: '6',
    name: 'Royal Enfield Classic 350',
    pricePerDay: 45,
    status: 'Available',
    image: getImage('moto6'),
    type: 'Cruiser',
    description: 'A retro-styled machine that brings back the golden age of motorcycling with its thumping engine and classic looks.',
    features: ['Single-Cylinder Thump', 'Spoke Wheels', 'Vintage Aesthetics', 'Comfortable Seat'],
  },
];

export type Rental = {
  id: string;
  motorcycleName: string;
  motorcycleImage: ImagePlaceholder;
  startDate: string;
  endDate: string;
  totalCost: number;
  status: 'Rented' | 'Completed' | 'Cancelled';
};

export const rentalHistory: Rental[] = [
  {
    id: 'R1001',
    motorcycleName: 'Yamaha NMAX 155',
    motorcycleImage: getImage('moto1'),
    startDate: '2024-05-10',
    endDate: '2024-05-12',
    totalCost: 70,
    status: 'Completed',
  },
  {
    id: 'R1002',
    motorcycleName: 'BMW G 310 GS',
    motorcycleImage: getImage('moto4'),
    startDate: '2024-06-01',
    endDate: '2024-06-05',
    totalCost: 260,
    status: 'Completed',
  },
  {
    id: 'R1003',
    motorcycleName: 'Honda CBR250RR',
    motorcycleImage: getImage('moto2'),
    startDate: '2024-07-20',
    endDate: '2024-07-22',
    totalCost: 110,
    status: 'Rented',
  },
  {
    id: 'R1004',
    motorcycleName: 'Vespa Primavera 150',
    motorcycleImage: getImage('moto5'),
    startDate: '2024-04-15',
    endDate: '2024-04-16',
    totalCost: 40,
    status: 'Cancelled',
  },
];

export type User = {
    id: string;
    fullName: string;
    username: string;
    idNumber: string;
    phone: string;
    loginType: 'Manual' | 'Google';
    email?: string;
}

export const users: User[] = [
    {
        id: 'U001',
        fullName: 'John Doe',
        username: 'johndoe',
        idNumber: '3201234567890001',
        phone: '081234567890',
        loginType: 'Manual'
    },
    {
        id: 'U002',
        fullName: 'Jane Smith',
        username: 'janesmith',
        idNumber: '3201234567890002',
        phone: '081234567891',
        loginType: 'Google',
        email: 'janesmith@example.com'
    }
]

export const getMotorcycleById = (id: string | null): Motorcycle | undefined => {
    if (!id) return undefined;
    return motorcycles.find(m => m.id === id);
}
