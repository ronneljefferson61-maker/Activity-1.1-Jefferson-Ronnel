import { HeritageSite } from "../components/molecules/HeritageCard";

export const heritageSites: HeritageSite[] = [
  {
    id: "hundred-islands",
    name: "Alaminos' Hundred Islands",
    location: "Alaminos City, Pangasinan",
    category: "Nature",
    description: "A breathtaking cluster of 124 mushroom-shaped islands scattered in the turquoise waters of the Lingayen Gulf, renowned for coral reefs and caves.",
    longDescription: "The Hundred Islands National Park is the first national park in the Philippines, covering 16.76 square kilometers. Each unique, mushroom-shaped island is formed from ancient coral deposits, covered in lush vegetation, and surrounded by clear, shallow waters. It is a premier destination for island hopping, snorkeling, diving, kayaking, and experiencing rich marine biodiversity.",
    imageSrc: "/images/hundred-islands.jpg",
    established: "1940",
    features: [
      "Island hopping (Governor's Island, Quezon Island, Marcos Island)",
      "Snorkeling in giant clam sanctuaries",
      "Spelunking in Imelda Cave and Cathedral Cave",
      "Kayaking, ziplining, and wall climbing"
    ],
    coordinates: "16.2167° N, 120.0333° E"
  },
  {
    id: "bolinao-lighthouse",
    name: "Bolinao's Cape Bolinao Lighthouse",
    location: "Bolinao, Pangasinan",
    category: "Historical",
    description: "Built in 1905, Cape Bolinao Lighthouse is one of the country's tallest and most historic lighthouses, providing sweeping vistas of the West Philippine Sea.",
    longDescription: "Standing 30.1 meters (101 feet) atop Punta Piedra Point, Cape Bolinao Lighthouse was built by Filipino, American, and British engineers. For over a century, its beacon has guided maritime traffic navigating the treacherous waters of the West Philippine Sea. It remains a monument to the province's rich maritime history and offers stunning views of the surrounding cliffs and sunsets.",
    imageSrc: "/images/bolinao-lighthouse.jpg",
    established: "1905",
    features: [
      "Panoramic views of Cape Bolinao cliffs",
      "Historical markers and museum details",
      "Sunset and seascape photography",
      "Proximity to Bolinao white sand beaches"
    ],
    coordinates: "16.3078° N, 119.7850° E"
  },
  {
    id: "balungao-springs",
    name: "Balungao's Hot Spring Resort",
    location: "Balungao, Pangasinan",
    category: "Adventure",
    description: "A wellness and hilltop adventure destination featuring natural hot and cold springs from Mount Balungao, complete with hiking trails and ziplines.",
    longDescription: "Nestled at the base of Mount Balungao, an extinct volcano, this hilltop adventure resort is famous for its natural hot springs flowing with therapeutic, mineral-rich volcanic water. The site combines relaxing thermal wellness with active recreation, featuring the second-longest zipline in the country, ATV trails, suspension bridges, and trekking routes.",
    imageSrc: "/images/balungao-springs.jpg",
    established: "2011",
    features: [
      "Therapeutic hot spring pools (up to 42°C)",
      "Adrenaline-pumping 1.4km hilltop zipline",
      "All-Terrain Vehicle (ATV) trail courses",
      "Guided trekking up Mount Balungao"
    ],
    coordinates: "15.8972° N, 120.6861° E"
  }
];
