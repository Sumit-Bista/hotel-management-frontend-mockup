export type RoomCategory = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export type Room = {
  id: string;
  name: string;
  category: string;
  view: string;
  guests: number;
  price: number;
  status: "available" | "occupied" | "booked";
  statusNote: string;
  image: string;
  features: string[];
};

export const roomCategories: RoomCategory[] = [
  {
    slug: "garden",
    title: "Garden Rooms",
    description: "Quiet rooms with private verandas and leafy garden views.",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "farm-view",
    title: "Farm View Suites",
    description: "Spacious suites looking out across the resort’s working farm.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "family",
    title: "Family Stays",
    description: "Room to settle in together, with generous living space.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
  },
];

export const rooms: Room[] = [
  {
    id: "garden-01",
    name: "Garden Room 01",
    category: "garden",
    view: "Private veranda · Garden view",
    guests: 2,
    price: 120,
    status: "available",
    statusNote: "Ready for your stay",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Garden View", "Private Balcony", "Study Table", "Smart TV", "Free Wi-Fi"],
  },
  {
    id: "garden-02",
    name: "Garden Room 02",
    category: "garden",
    view: "Private veranda · Garden view",
    guests: 2,
    price: 120,
    status: "booked",
    statusNote: "Booked for these dates",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Garden View", "Private Balcony", "Study Table", "TV", "Tea & Coffee"],
  },
  {
    id: "garden-03",
    name: "Garden Room 03",
    category: "garden",
    view: "Ground floor · Courtyard view",
    guests: 2,
    price: 135,
    status: "available",
    statusNote: "Ready for your stay",
    image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Courtyard View", "Study Table", "Smart TV", "Rain Shower", "Free Wi-Fi"],
  },
  {
    id: "farm-01",
    name: "Farm View Suite 01",
    category: "farm-view",
    view: "King bed · Pasture balcony",
    guests: 3,
    price: 165,
    status: "occupied",
    statusNote: "Currently occupied",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Balcony View", "Farm View", "Study Table", "Smart TV", "Minibar"],
  },
  {
    id: "farm-02",
    name: "Farm View Suite 02",
    category: "farm-view",
    view: "King bed · Orchard view",
    guests: 3,
    price: 175,
    status: "available",
    statusNote: "Ready for your stay",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Balcony View", "Orchard View", "Study Table", "Smart TV", "Free Wi-Fi"],
  },
  {
    id: "farm-03",
    name: "Farm View Suite 03",
    category: "farm-view",
    view: "Pasture balcony · Sitting area",
    guests: 3,
    price: 185,
    status: "booked",
    statusNote: "Booked for these dates",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Balcony View", "Himalayan View", "Study Table", "Smart TV", "Bathtub"],
  },
  {
    id: "family-01",
    name: "Family Suite 01",
    category: "family",
    view: "Two bedrooms · Courtyard access",
    guests: 4,
    price: 220,
    status: "available",
    statusNote: "Ready for your stay",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Balcony View", "Two Bedrooms", "Study Table", "Smart TV", "Dining Area"],
  },
  {
    id: "family-02",
    name: "Family Suite 02",
    category: "family",
    view: "Two bedrooms · Garden patio",
    guests: 5,
    price: 245,
    status: "occupied",
    statusNote: "Currently occupied",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    features: ["A/C", "Garden View", "Private Patio", "Study Table", "Smart TV", "Kitchenette"],
  },
];

export function getRoom(id: string) {
  return rooms.find((room) => room.id === id);
}
