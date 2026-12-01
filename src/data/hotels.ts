
export type Hotel = {
  id: number;
  name: string;
  city: string;
  location: string;
  price: number;
  rating?: number;
  reviews: number;
  category: string;
  image: string;
  featured?: boolean;
  description: string;
  amenities: string[];
};

export const hotels: Hotel[] = [
  {
    id: 1,
    name: "The Leela Palace",
    city: "Bengaluru",
    location: "Old Airport Road",
    price: 11500,
    rating: 4.9,
    reviews: 1280,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900",
    featured: true,
    description: "Experience exceptional luxury and hospitality in an elegant palace-inspired setting.",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Spa", "Restaurant", "Gym"]
  },
  {
    id: 2,
    name: "Urban Crown Suites",
    city: "Bengaluru",
    location: "Whitefield",
    price: 4200,
    rating: 4.5,
    reviews: 420,
    category: "Budget",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
    description: "A stylish and comfortable stay for business and leisure travellers.",
    amenities: ["Free Wi-Fi", "Restaurant", "Parking", "Room Service"]
  },
  {
    id: 3,
    name: "Taj Lake Palace",
    city: "Udaipur",
    location: "Lake Pichola",
    price: 12000,
    rating: 4.9,
    reviews: 980,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=900",
    featured: true,
    description: "Discover a royal lakeside escape surrounded by breathtaking architecture.",
    amenities: ["Lake View", "Free Wi-Fi", "Spa", "Restaurant", "Pool"]
  },
  {
    id: 4,
    name: "Royal Heritage Haveli",
    city: "Udaipur",
    location: "Fateh Sagar Road",
    price: 6800,
    rating: 4.7,
    reviews: 630,
    category: "Boutique",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    description: "A charming heritage-inspired retreat with beautiful traditional interiors.",
    amenities: ["Garden", "Restaurant", "Free Wi-Fi", "Room Service"]
  },
  {
    id: 5,
    name: "Misty Mountain Retreat",
    city: "Ooty",
    location: "Nilgiri Hills",
    price: 4200,
    rating: 4.7,
    reviews: 645,
    category: "Resort",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900",
    description: "Relax in the peaceful surroundings of the beautiful Nilgiri Mountains.",
    amenities: ["Mountain View", "Garden", "Restaurant", "Free Parking"]
  },
  {
    id: 6,
    name: "Fern Valley Resort",
    city: "Ooty",
    location: "Coonoor Road",
    price: 5500,
    rating: 4.6,
    reviews: 390,
    category: "Resort",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=901",
    description: "Enjoy a refreshing mountain holiday surrounded by greenery.",
    amenities: ["Garden", "Mountain View", "Restaurant", "Bonfire"]
  },
  {
    id: 7,
    name: "The Grand Horizon",
    city: "Goa",
    location: "Candolim Beach",
    price: 8500,
    rating: 4.8,
    reviews: 832,
    category: "Beach",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=901",
    featured: true,
    description: "Enjoy a relaxing coastal getaway with beautiful beach surroundings.",
    amenities: ["Beach Access", "Swimming Pool", "Restaurant", "Spa"]
  },
  {
    id: 8,
    name: "Azure Coast Resort",
    city: "Goa",
    location: "Calangute",
    price: 5900,
    rating: 4.6,
    reviews: 510,
    category: "Beach",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900",
    description: "A tropical escape with comfortable rooms and a relaxed atmosphere.",
    amenities: ["Beach Access", "Pool", "Free Wi-Fi", "Bar"]
  },
  {
    id: 9,
    name: "Serenity Suites",
    city: "Munnar",
    location: "Tea Garden Road",
    price: 3500,
    rating: 4.6,
    reviews: 420,
    category: "Resort",
    image: "https://r1imghtlak.mmtcdn.com/ff908ea0-4533-4d0d-a471-b42ee06a42f0.jpg",    description: "A peaceful retreat surrounded by beautiful tea gardens.",
    amenities: ["Garden View", "Free Wi-Fi", "Restaurant", "Parking"]
  },
  {
    id: 10,
    name: "Cloud Valley Escape",
    city: "Munnar",
    location: "Mattupetty",
    price: 7200,
    rating: 4.8,
    reviews: 580,
    category: "Resort",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    description: "Wake up to spectacular mountain views and peaceful surroundings.",
    amenities: ["Mountain View", "Balcony", "Restaurant", "Bonfire"]
  },
  {
    id: 11,
    name: "The Royal Orchid",
    city: "Jaipur",
    location: "Civil Lines",
    price: 5800,
    rating: 4.8,
    reviews: 710,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=901",
    description: "Enjoy refined comfort and warm hospitality in Jaipur.",
    amenities: ["Swimming Pool", "Restaurant", "Free Wi-Fi", "Gym"]
  },
  {
    id: 12,
    name: "Pink City Heritage Stay",
    city: "Jaipur",
    location: "Bani Park",
    price: 3200,
    rating: 4.4,
    reviews: 280,
    category: "Boutique",
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=900",
    description: "Discover traditional Rajasthani hospitality in a charming boutique stay.",
    amenities: ["Garden", "Restaurant", "Wi-Fi", "Parking"]
  },
  {
    id: 13,
    name: "Mountain Bliss Resort",
    city: "Coorg",
    location: "Madikeri",
    price: 4800,
    rating: 4.5,
    reviews: 350,
    category: "Resort",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
    description: "Escape into nature with a relaxing mountain retreat.",
    amenities: ["Mountain View", "Garden", "Restaurant", "Parking"]
  },
  {
    id: 14,
    name: "Coffee Estate Retreat",
    city: "Coorg",
    location: "Virajpet",
    price: 6500,
    rating: 4.7,
    reviews: 440,
    category: "Boutique",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
    description: "A peaceful boutique escape surrounded by coffee plantations.",
    amenities: ["Coffee Estate View", "Garden", "Restaurant", "Bonfire"]
  },
  {
    id: 15,
    name: "Azure Beach Resort",
    city: "Pondicherry",
    location: "White Town",
    price: 5200,
    rating: 4.7,
    reviews: 510,
    category: "Beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    description: "Experience a refreshing seaside holiday near the French Quarter.",
    amenities: ["Beach Access", "Swimming Pool", "Restaurant", "Wi-Fi"]
  },
  {
    id: 16,
    name: "French Quarter Inn",
    city: "Pondicherry",
    location: "White Town",
    price: 2900,
    rating: 4.3,
    reviews: 215,
    category: "Boutique",
    image: "https://www.cghearth.com/uploads/DestinationImages/20170528185011PMDestImgpalaisdemahe-facade1.jpg",    
    description: "A cosy boutique stay with charming French-inspired architecture.",
    amenities: ["Free Wi-Fi", "Cafe", "Garden", "Room Service"]
  },
  {
    id: 17,
    name: "Urban Nest Hotel",
    city: "Chennai",
    location: "T Nagar",
    price: 2800,
    rating: 4.3,
    reviews: 290,
    category: "Budget",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900",
    description: "A comfortable and convenient stay for city travellers.",
    amenities: ["Free Wi-Fi", "Restaurant", "Parking", "Room Service"]
  },
  {
    id: 18,
    name: "Marina Grand",
    city: "Chennai",
    location: "ECR",
    price: 8900,
    rating: 4.8,
    reviews: 760,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900",
    description: "Enjoy premium comfort and relaxing coastal surroundings.",
    amenities: ["Sea View", "Swimming Pool", "Spa", "Restaurant"]
  },
  {
    id: 19,
    name: "The Metropolitan",
    city: "Mumbai",
    location: "Marine Drive",
    price: 10500,
    rating: 4.9,
    reviews: 920,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?w=900",
    description: "Discover elegant city living with beautiful urban surroundings.",
    amenities: ["Sea View", "Gym", "Restaurant", "Free Wi-Fi"]
  },
  {
    id: 20,
    name: "Cityscape Residency",
    city: "Mumbai",
    location: "Andheri West",
    price: 4500,
    rating: 4.5,
    reviews: 390,
    category: "Budget",
    image: "https://images.unsplash.com/photo-1559599238-308793637427?w=900",
    description: "A modern and convenient base for exploring Mumbai.",
    amenities: ["Free Wi-Fi", "Restaurant", "Parking", "Air Conditioning"]
  },
  {
    id: 21,
    name: "Royal Heritage Inn",
    city: "Hyderabad",
    location: "Banjara Hills",
    price: 7500,
    rating: 4.8,
    reviews: 670,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=900",
    description: "A sophisticated stay with exceptional city hospitality.",
    amenities: ["Swimming Pool", "Spa", "Restaurant", "Wi-Fi"]
  },
  {
    id: 22,
    name: "Pearl City Suites",
    city: "Hyderabad",
    location: "Hitech City",
    price: 3800,
    rating: 4.4,
    reviews: 310,
    category: "Budget",
    image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=900",
    description: "A practical and comfortable stay for business and leisure.",
    amenities: ["Free Wi-Fi", "Gym", "Restaurant", "Parking"]
  },
  {
    id: 23,
    name: "Green Valley Stay",
    city: "Wayanad",
    location: "Vythiri",
    price: 3900,
    rating: 4.5,
    reviews: 180,
    category: "Resort",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
    description: "A quiet escape surrounded by lush greenery and natural beauty.",
    amenities: ["Garden", "Nature View", "Restaurant", "Parking"]
  },
  {
    id: 24,
    name: "Himalayan View Lodge",
    city: "Manali",
    location: "Old Manali",
    price: 6200,
    rating: 4.7,
    reviews: 490,
    category: "Resort",
    image: "https://pix10.agoda.net/hotelImages/25462856/-1/1ab7f40a8ababef7e2bcd152e5b508b2.jpg?ca=20&ce=1&s=1024x768",    description: "Enjoy crisp mountain air and spectacular Himalayan scenery.",
    amenities: ["Mountain View", "Fireplace", "Restaurant", "Balcony"]
  },
  {
    id: 25,
    name: "The Grand Residency",
    city: "Kochi",
    location: "Fort Kochi",
    price: 1500,
    reviews: 0,
    category: "Budget",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900",
    description: "A simple and welcoming stay for travellers exploring historic Kochi.",
    amenities: ["Free Wi-Fi", "Restaurant", "Room Service"]
  }
];
