import tourImg01 from "../images/tour-img01.jpg";
import tourImg02 from "../images/tour-img02.jpg";
import tourImg03 from "../images/tour-img03.jpg";
import tourImg04 from "../images/tour-img04.jpg";
import tourImg05 from "../images/tour-img05.jpg";
import tourImg06 from "../images/tour-img06.jpg";
import tourImg07 from "../images/tour-img07.jpg";
import gallery01 from "../images/gallery-01.jpg";
import gallery02 from "../images/gallery-02.jpg";
import gallery03 from "../images/gallery-03.jpg";
import gallery04 from "../images/gallery-04.jpg";
import gallery05 from "../images/gallery-05.jpg";
import gallery06 from "../images/gallery-06.jpg";
import gallery07 from "../images/gallery-07.jpg";

const tours = [
  {
    id: "01",
    title: "Amazon Rainforest Expedition",
    city: "Manaus",
    distance: 300,
    address: 'Manaus, Amazonas, Brazil',
    price: 599,
    maxGroupSize: 8,
    desc: "Embark on a 5-day immersive expedition into the heart of the Amazon Rainforest. Journey through the Rio Negro and Amazon River confluence, explore pristine rainforest trails, and discover incredible biodiversity. Experience includes: Guided jungle treks with expert naturalists, nocturnal wildlife spotting, visits to indigenous communities, canopy walkway adventures, river dolphin watching, piranha fishing, and overnight stays in an eco-lodge. Learn about rainforest conservation, medicinal plants, and Amazonian culture. Perfect for nature enthusiasts and adventure seekers looking for an authentic Amazon experience.",
    reviews: [
      {
        name: "Maria Silva",
        rating: 5.0,
      },
      {
        name: "James Cooper",
        rating: 4.8,
      },
      {
        name: "Ana Santos",
        rating: 4.9,
      }
    ],
    avgRating: 4.9,
    photo: "https://images.unsplash.com/photo-1518182170546-07661fd94144?w=800&auto=format&fit=crop&q=80",
    featured: true,
  },
  {
    id: "02",
    title: "Bali Temple Tour",
    city: "Indonesia",
    distance: 400,
    address: 'Ubud, Bali, Indonesia',
    price: 96,
    maxGroupSize: 8,
    desc: "Discover the spiritual heart of Bali with visits to ancient temples. Experience traditional ceremonies, learn about Balinese culture, and explore the lush landscapes of Ubud. Includes temple visits and cultural workshops.",
    reviews: [
      {
        name: "Michael Chen",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: gallery02,
    featured: true,
  },
  {
    id: "03",
    title: "Northern Lights Experience",
    city: "Norway",
    distance: 500,
    address: 'Tromsø, Norway',
    price: 76,
    maxGroupSize: 8,
    desc: "Witness the spectacular Northern Lights in Tromsø. Includes guided aurora hunting, photography tips, and warm clothing rental. Perfect for nature lovers and photographers.",
    reviews: [
      {
        name: "Emma Wilson",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: gallery03,
    featured: true,
  },
  {
    id: "04",
    title: "Mountain Trek",
    city: "Switzerland",
    distance: 500,
    address: 'Zermatt, Switzerland',
    price: 85,
    maxGroupSize: 8,
    desc: "Trek through the Swiss Alps with views of the Matterhorn. Experience pristine mountain air, alpine meadows, and traditional Swiss hospitality. Suitable for moderate fitness levels.",
    reviews: [
      {
        name: "David Brown",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: gallery04,
    featured: true,
  },
  {
    id: "05",
    title: "Beach Paradise",
    city: "Maldives",
    distance: 500,
    address: 'Male, Maldives',
    price: 75,
    maxGroupSize: 8,
    desc: "Relax on pristine white-sand beaches and explore crystal-clear waters. Includes snorkeling, sunset cruises, and beachfront accommodation. Perfect for couples and families.",
    reviews: [
      {
        name: "Lisa Anderson",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: gallery05,
    featured: false,
  },
  {
    id: "06",
    title: "Cherry Blossom Festival",
    city: "Japan",
    distance: 500,
    address: 'Tokyo, Japan',
    price: 88,
    maxGroupSize: 8,
    desc: "Experience the magical cherry blossom season in Tokyo. Visit famous parks, participate in traditional hanami parties, and learn about Japanese spring traditions. Includes guided tours and cultural activities.",
    reviews: [
      {
        name: "James Wilson",
        rating: 4.4,
      },
    ],
    avgRating: 4.5,
    photo: gallery06,
    featured: false,
  },
  {
    id: "07",
    title: "French Riviera",
    city: "France",
    distance: 500,
    address: 'Nice, France',
    price: 79,
    maxGroupSize: 8,
    desc: "Explore the glamorous French Riviera from Nice. Visit charming coastal towns, enjoy Mediterranean cuisine, and experience the region's famous art scene. Includes wine tasting and coastal walks.",
    reviews: [
      {
        name: "Sophie Martin",
        rating: 4.7,
      },
    ],
    avgRating: 4.5,
    photo: gallery07,
    featured: false,
  },
  {
    id: "08",
    title: "Safari Adventure",
    city: "Kenya",
    distance: 500,
    address: 'Nairobi, Kenya',
    price: 99,
    maxGroupSize: 8,
    desc: "Embark on an unforgettable safari in Kenya's national parks. Spot the Big Five, learn about wildlife conservation, and experience traditional Maasai culture. Includes guided game drives and luxury camping.",
    reviews: [
    ],
    avgRating: 4.5,
    photo: tourImg03,
    featured: false,
  },
];

export default tours;
