export type AirlineRegion =
  | "North America"
  | "Europe"
  | "Asia-Pacific"
  | "Middle East & Africa"
  | "Latin America";

export type CarrierTier = "full-service" | "low-cost" | "regional" | "charter";

export interface AirlineGuide {
  code: string;
  slug: string;
  flightSlug: string;
  name: string;
  title: string;
  country: string;
  region: AirlineRegion;
  tier: CarrierTier;
  description: string;
  hubs: string[];
  popularRoutes: { from: string; to: string; label: string; estimate: string }[];
  cabinClasses: string[];
}

interface RawAirline {
  code: string;
  name: string;
  country: string;
  region: AirlineRegion;
  description: string;
}

const LOW_COST_CODES = new Set([
  "WN", "NK", "SY", "G4", "VY", "PC", "QP", "TR", "ZG", "FR", "U2",
  "Y4", "VB", "F9", "VJ", "AL", "EW", "DY", "N0",
]);

const REGIONAL_CODES = new Set([
  "PT", "OO", "ZW", "YV", "YX", "C5", "9E", "QX", "MQ", "OH", "PD",
]);

const CHARTER_CODES = new Set(["XE"]);

const RAW_AIRLINES: RawAirline[] = [
  {
    code: "AA",
    name: "American Airlines",
    country: "United States",
    region: "North America",
    description:
      "American Airlines is one of the world's largest airlines, operating an extensive domestic and international network from major U.S. hubs.",
  },
  {
    code: "DL",
    name: "Delta Air Lines",
    country: "United States",
    region: "North America",
    description:
      "Delta Air Lines is a leading global carrier serving hundreds of destinations across North America, Europe, Asia, Latin America, and Africa.",
  },
  {
    code: "WN",
    name: "Southwest Airlines",
    country: "United States",
    region: "North America",
    description:
      "Southwest Airlines is the largest domestic airline in the United States, known for low fares, flexible policies, and an extensive route network.",
  },
  {
    code: "B6",
    name: "JetBlue Airways",
    country: "United States",
    region: "North America",
    description:
      "JetBlue Airways is a major U.S. airline offering affordable service with a strong presence on East Coast, Caribbean, and transatlantic routes.",
  },
  {
    code: "AS",
    name: "Alaska Airlines",
    country: "United States",
    region: "North America",
    description:
      "Alaska Airlines is a major U.S. carrier serving destinations across North America with hubs on the West Coast.",
  },
  {
    code: "NK",
    name: "Spirit Airlines",
    country: "United States",
    region: "North America",
    description:
      "Spirit Airlines is an ultra-low-cost U.S. airline operating affordable domestic and international flights.",
  },
  {
    code: "SY",
    name: "Sun Country Airlines",
    country: "United States",
    region: "North America",
    description:
      "Sun Country Airlines is a U.S. low-cost carrier focused on leisure travel across North America and the Caribbean.",
  },
  {
    code: "XE",
    name: "JSX",
    country: "United States",
    region: "North America",
    description:
      "JSX is a premium public charter airline offering hassle-free, semi-private jet service between select U.S. cities with private terminal access and a streamlined travel experience.",
  },
  {
    code: "G4",
    name: "Allegiant Air",
    country: "United States",
    region: "North America",
    description:
      "Allegiant Air is a U.S. ultra-low-cost airline connecting smaller cities with popular vacation destinations.",
  },
  {
    code: "LH",
    name: "Lufthansa",
    country: "Germany",
    region: "Europe",
    description:
      "Lufthansa is Germany's flag carrier and one of Europe's largest airlines, serving destinations worldwide.",
  },
  {
    code: "BA",
    name: "British Airways",
    country: "United Kingdom",
    region: "Europe",
    description:
      "British Airways is the United Kingdom's flag carrier, operating a comprehensive global route network from London Heathrow.",
  },
  {
    code: "LX",
    name: "Swiss International Air Lines",
    country: "Switzerland",
    region: "Europe",
    description:
      "Swiss International Air Lines is Switzerland's flag carrier, providing premium service across Europe and long-haul destinations.",
  },
  {
    code: "EK",
    name: "Emirates",
    country: "United Arab Emirates",
    region: "Middle East & Africa",
    description:
      "Emirates is one of the world's leading international airlines, connecting passengers through its global hub in Dubai.",
  },
  {
    code: "TK",
    name: "Turkish Airlines",
    country: "Turkey",
    region: "Europe",
    description:
      "Turkish Airlines flies to more countries than any other airline, connecting global destinations through Istanbul.",
  },
  {
    code: "AC",
    name: "Air Canada",
    country: "Canada",
    region: "North America",
    description:
      "Air Canada is Canada's largest airline and flag carrier, serving an extensive domestic and international network across six continents.",
  },
  {
    code: "UX",
    name: "Air Europa",
    country: "Spain",
    region: "Europe",
    description:
      "Air Europa is a Spanish airline connecting Europe with the Americas, the Caribbean, and domestic destinations across Spain.",
  },
  {
    code: "VY",
    name: "Vueling",
    country: "Spain",
    region: "Europe",
    description:
      "Vueling is one of Europe's leading low-cost airlines, operating an extensive network across Europe, North Africa, and the Middle East.",
  },
  {
    code: "PC",
    name: "Pegasus Airlines",
    country: "Turkey",
    region: "Europe",
    description:
      "Pegasus Airlines is Turkey's leading low-cost carrier, connecting Europe, the Middle East, Central Asia, and domestic Turkish destinations.",
  },
  {
    code: "QP",
    name: "Akasa Air",
    country: "India",
    region: "Asia-Pacific",
    description:
      "Akasa Air is a rapidly growing Indian airline offering affordable domestic and international flights with a modern Boeing 737 MAX fleet.",
  },
  {
    code: "TR",
    name: "Scoot",
    country: "Singapore",
    region: "Asia-Pacific",
    description:
      "Scoot is Singapore Airlines' low-cost subsidiary, operating routes across Asia, Australia, Europe, and the Middle East.",
  },
  {
    code: "ZG",
    name: "ZIPAIR",
    country: "Japan",
    region: "Asia-Pacific",
    description:
      "ZIPAIR is Japan Airlines' low-cost international airline, offering affordable long-haul flights from Tokyo to destinations across Asia and North America.",
  },
  {
    code: "HA",
    name: "Hawaiian Airlines",
    country: "United States",
    region: "North America",
    description:
      "Hawaiian Airlines is Hawaii's largest airline, connecting the Hawaiian Islands with the U.S. mainland, Asia, Oceania, and the South Pacific.",
  },
  {
    code: "FR",
    name: "Ryanair",
    country: "Ireland",
    region: "Europe",
    description:
      "Ryanair is Europe's largest low-cost airline, offering extensive point-to-point service across the continent.",
  },
  {
    code: "U2",
    name: "easyJet",
    country: "United Kingdom",
    region: "Europe",
    description:
      "easyJet is one of Europe's largest low-cost carriers, serving hundreds of routes across Europe and North Africa.",
  },
  {
    code: "Y4",
    name: "Volaris Airlines",
    country: "Mexico",
    region: "Latin America",
    description:
      "Volaris is a major low-cost carrier in Mexico with routes across Mexico, the United States, Central America, and South America.",
  },
  {
    code: "VB",
    name: "Viva Aerobus",
    country: "Mexico",
    region: "Latin America",
    description:
      "Viva Aerobus is a Mexican low-cost airline based in Monterrey, offering affordable domestic and international flights.",
  },
  {
    code: "CA",
    name: "Air China",
    country: "China",
    region: "Asia-Pacific",
    description:
      "Air China is China's flag carrier and a Star Alliance member with long-haul and domestic service from Beijing and Shanghai.",
  },
  {
    code: "UA",
    name: "United Airlines",
    country: "United States",
    region: "North America",
    description:
      "United Airlines operates one of the world's largest route networks, connecting North America with global destinations.",
  },
  {
    code: "CZ",
    name: "China Southern Airlines",
    country: "China",
    region: "Asia-Pacific",
    description:
      "China Southern Airlines is one of China's largest carriers, serving extensive routes across Asia and beyond.",
  },
  {
    code: "AI",
    name: "Air India",
    country: "India",
    region: "Asia-Pacific",
    description:
      "Air India is India's flag carrier, connecting major Indian cities with Asia, Europe, North America, and the Middle East.",
  },
  {
    code: "MU",
    name: "China Eastern Airlines",
    country: "China",
    region: "Asia-Pacific",
    description:
      "China Eastern Airlines serves a broad domestic and international network from major Chinese hubs.",
  },
  {
    code: "OK",
    name: "Czech Airlines",
    country: "Czech Republic",
    region: "Europe",
    description:
      "Czech Airlines is one of Europe's older carriers, historically serving routes from Prague across Europe.",
  },
  {
    code: "SA",
    name: "South African Airways",
    country: "South Africa",
    region: "Middle East & Africa",
    description:
      "South African Airways is South Africa's flag carrier, known for regional African and international services.",
  },
  {
    code: "LY",
    name: "El Al Israel Airlines",
    country: "Israel",
    region: "Middle East & Africa",
    description:
      "El Al Israel Airlines connects Israel with destinations across Europe, North America, Africa, and Asia.",
  },
  {
    code: "KQ",
    name: "Kenya Airways",
    country: "Kenya",
    region: "Middle East & Africa",
    description:
      "Kenya Airways is a leading African carrier based in Nairobi with strong connectivity across Africa and long-haul markets.",
  },
  {
    code: "MS",
    name: "Egyptair",
    country: "Egypt",
    region: "Middle East & Africa",
    description:
      "Egyptair is Egypt's national airline, operating from Cairo to destinations in Africa, Europe, the Middle East, and Asia.",
  },
  {
    code: "DE",
    name: "Condor Airlines",
    country: "Germany",
    region: "Europe",
    description:
      "Condor Airlines is a German leisure carrier offering holiday routes to Europe, the Americas, Africa, and beyond.",
  },
  {
    code: "F9",
    name: "Frontier Airlines",
    country: "United States",
    region: "North America",
    description:
      "Frontier Airlines is a U.S. ultra-low-cost carrier focused on affordable domestic and international travel.",
  },
  {
    code: "PT",
    name: "Piedmont Airlines",
    country: "United States",
    region: "North America",
    description:
      "Piedmont Airlines is a regional carrier operating under the American Eagle brand.",
  },
  {
    code: "OO",
    name: "SkyWest Airlines",
    country: "United States",
    region: "North America",
    description:
      "SkyWest Airlines operates regional flights for major U.S. airline partners across North America.",
  },
  {
    code: "ZW",
    name: "Air Wisconsin",
    country: "United States",
    region: "North America",
    description:
      "Air Wisconsin is a regional U.S. carrier supporting scheduled service for major airline partners.",
  },
  {
    code: "YV",
    name: "Mesa Airlines",
    country: "United States",
    region: "North America",
    description:
      "Mesa Airlines is a regional carrier operating routes for major U.S. airline brands.",
  },
  {
    code: "YX",
    name: "Republic Airways",
    country: "United States",
    region: "North America",
    description:
      "Republic Airways is a U.S. regional airline operating flights for major network carriers.",
  },
  {
    code: "C5",
    name: "CommuteAir",
    country: "United States",
    region: "North America",
    description:
      "CommuteAir is a regional airline operating flights under the United Express brand.",
  },
  {
    code: "9E",
    name: "Endeavor Air",
    country: "United States",
    region: "North America",
    description:
      "Endeavor Air is a Delta Connection regional carrier serving cities across North America.",
  },
  {
    code: "MF",
    name: "Xiamen Airlines",
    country: "China",
    region: "Asia-Pacific",
    description:
      "Xiamen Airlines is a Chinese carrier known for domestic and international service from Fujian province.",
  },
  {
    code: "QX",
    name: "Horizon Air",
    country: "United States",
    region: "North America",
    description:
      "Horizon Air is an Alaska Air Group regional airline serving the Pacific Northwest and western U.S.",
  },
  {
    code: "MQ",
    name: "Envoy Air",
    country: "United States",
    region: "North America",
    description:
      "Envoy Air is an American Airlines Group regional carrier operating American Eagle flights.",
  },
  {
    code: "OH",
    name: "PSA Airlines",
    country: "United States",
    region: "North America",
    description:
      "PSA Airlines is a regional airline operating as American Eagle from hubs across the United States.",
  },
  {
    code: "PD",
    name: "Porter Airlines",
    country: "Canada",
    region: "North America",
    description:
      "Porter Airlines is a Canadian carrier known for efficient regional and transborder travel.",
  },
  {
    code: "SK",
    name: "Scandinavian Airlines",
    country: "Scandinavia",
    region: "Europe",
    description:
      "Scandinavian Airlines connects Denmark, Norway, and Sweden with Europe, Asia, and North America.",
  },
  {
    code: "SU",
    name: "Aeroflot",
    country: "Russia",
    region: "Europe",
    description:
      "Aeroflot is a long-established carrier historically serving Russian domestic and international routes.",
  },
  {
    code: "AY",
    name: "Finnair",
    country: "Finland",
    region: "Europe",
    description:
      "Finnair is Finland's flag carrier, known for Nordic design and Europe-Asia connectivity through Helsinki.",
  },
  {
    code: "AD",
    name: "Azul Airlines",
    country: "Brazil",
    region: "Latin America",
    description:
      "Azul Airlines is a major Brazilian carrier serving an extensive network across Brazil and international destinations.",
  },
  {
    code: "AV",
    name: "Avianca",
    country: "Colombia",
    region: "Latin America",
    description:
      "Avianca is one of Latin America's leading airlines, connecting the Americas with Europe and beyond.",
  },
  {
    code: "KE",
    name: "Korean Air",
    country: "South Korea",
    region: "Asia-Pacific",
    description:
      "Korean Air is South Korea's flagship carrier with a broad international network from Seoul.",
  },
  {
    code: "GA",
    name: "Garuda Indonesia",
    country: "Indonesia",
    region: "Asia-Pacific",
    description:
      "Garuda Indonesia is Indonesia's flag carrier, offering domestic and international service from Jakarta and other hubs.",
  },
  {
    code: "VJ",
    name: "VietJet Air",
    country: "Vietnam",
    region: "Asia-Pacific",
    description:
      "VietJet Air is a Vietnamese low-cost carrier serving domestic and international routes across Asia.",
  },
  {
    code: "WS",
    name: "WestJet",
    country: "Canada",
    region: "North America",
    description:
      "WestJet is a Canadian airline serving North America, the Caribbean, Europe, and leisure destinations.",
  },
  {
    code: "AL",
    name: "Malta Air",
    country: "Malta",
    region: "Europe",
    description:
      "Malta Air is a Malta-based airline operating as part of the Ryanair Group.",
  },
  {
    code: "EW",
    name: "Eurowings",
    country: "Germany",
    region: "Europe",
    description:
      "Eurowings is a German low-cost airline offering short and medium-haul flights across Europe and beyond.",
  },
  {
    code: "DY",
    name: "Norwegian Air",
    country: "Norway",
    region: "Europe",
    description:
      "Norwegian Air is a Scandinavian carrier known for affordable travel across Europe and selected international routes.",
  },
  {
    code: "HX",
    name: "Hong Kong Airlines",
    country: "Hong Kong",
    region: "Asia-Pacific",
    description:
      "Hong Kong Airlines connects Hong Kong with destinations across Asia and selected international markets.",
  },
  {
    code: "RJ",
    name: "Royal Jordanian",
    country: "Jordan",
    region: "Middle East & Africa",
    description:
      "Royal Jordanian is Jordan's flag carrier with routes across the Middle East, Europe, Asia, Africa, and North America.",
  },
  {
    code: "AT",
    name: "Royal Air Maroc",
    country: "Morocco",
    region: "Middle East & Africa",
    description:
      "Royal Air Maroc is Morocco's national carrier, based in Casablanca with strong Africa-Europe connectivity.",
  },
  {
    code: "IB",
    name: "Iberia",
    country: "Spain",
    region: "Europe",
    description:
      "Iberia is Spain's national airline, connecting Madrid with Europe, the Americas, Africa, and the Middle East.",
  },
  {
    code: "NZ",
    name: "Air New Zealand",
    country: "New Zealand",
    region: "Asia-Pacific",
    description:
      "Air New Zealand is New Zealand's flag carrier with Pacific, Asia, North America, and domestic routes.",
  },
  {
    code: "KU",
    name: "Kuwait Airways",
    country: "Kuwait",
    region: "Middle East & Africa",
    description:
      "Kuwait Airways is Kuwait's national carrier, serving the Middle East, Asia, Europe, and North America.",
  },
  {
    code: "QF",
    name: "Qantas Airways",
    country: "Australia",
    region: "Asia-Pacific",
    description:
      "Qantas Airways is Australia's flagship airline with extensive domestic and international service.",
  },
  {
    code: "CX",
    name: "Cathay Pacific",
    country: "Hong Kong",
    region: "Asia-Pacific",
    description:
      "Cathay Pacific is Hong Kong's flagship carrier serving Asia, North America, Europe, and Oceania.",
  },
  {
    code: "WY",
    name: "Oman Air",
    country: "Oman",
    region: "Middle East & Africa",
    description:
      "Oman Air is the national airline of Oman, based in Muscat with routes across Asia, Africa, Europe, and the Middle East.",
  },
  {
    code: "VS",
    name: "Virgin Atlantic",
    country: "United Kingdom",
    region: "Europe",
    description:
      "Virgin Atlantic is a British long-haul carrier with major routes from London and Manchester.",
  },
  {
    code: "SN",
    name: "Brussels Airlines",
    country: "Belgium",
    region: "Europe",
    description:
      "Brussels Airlines is Belgium's national airline and a Lufthansa Group member.",
  },
  {
    code: "AF",
    name: "Air France",
    country: "France",
    region: "Europe",
    description:
      "Air France is France's flag carrier, serving global destinations from Paris Charles de Gaulle.",
  },
  {
    code: "JL",
    name: "Japan Airlines",
    country: "Japan",
    region: "Asia-Pacific",
    description:
      "Japan Airlines is one of Japan's leading international airlines with routes across Asia, North America, Europe, and Oceania.",
  },
  {
    code: "EY",
    name: "Etihad Airways",
    country: "United Arab Emirates",
    region: "Middle East & Africa",
    description:
      "Etihad Airways is the national airline of the UAE, based in Abu Dhabi with premium global service.",
  },
  {
    code: "TP",
    name: "TAP Air Portugal",
    country: "Portugal",
    region: "Europe",
    description:
      "TAP Air Portugal is Portugal's national carrier with strong links between Europe, Africa, and the Americas.",
  },
  {
    code: "OS",
    name: "Austrian Airlines",
    country: "Austria",
    region: "Europe",
    description:
      "Austrian Airlines connects Vienna with Europe, Asia, and the Americas as part of the Lufthansa Group.",
  },
  {
    code: "BW",
    name: "Caribbean Airlines",
    country: "Trinidad and Tobago",
    region: "Latin America",
    description:
      "Caribbean Airlines is a major Caribbean carrier serving North America, South America, and island routes.",
  },
  {
    code: "ET",
    name: "Ethiopian Airlines",
    country: "Ethiopia",
    region: "Middle East & Africa",
    description:
      "Ethiopian Airlines is Africa's largest airline, connecting Addis Ababa with destinations on five continents.",
  },
  {
    code: "PR",
    name: "Philippine Airlines",
    country: "Philippines",
    region: "Asia-Pacific",
    description:
      "Philippine Airlines is the flag carrier of the Philippines, known for warm service across domestic and international routes.",
  },
  {
    code: "BR",
    name: "EVA Air",
    country: "Taiwan",
    region: "Asia-Pacific",
    description:
      "EVA Air is a Taiwanese international airline recognized for comfort, service, and global connectivity.",
  },
  {
    code: "FJ",
    name: "Fiji Airways",
    country: "Fiji",
    region: "Asia-Pacific",
    description:
      "Fiji Airways is Fiji's national airline, linking the South Pacific with Asia, North America, Australia, and New Zealand.",
  },
  {
    code: "TG",
    name: "Thai Airways",
    country: "Thailand",
    region: "Asia-Pacific",
    description:
      "Thai Airways is Thailand's flag carrier, based at Bangkok Suvarnabhumi Airport.",
  },
  {
    code: "EI",
    name: "Aer Lingus",
    country: "Ireland",
    region: "Europe",
    description:
      "Aer Lingus is Ireland's flag carrier with a strong network between Europe and North America.",
  },
  {
    code: "VN",
    name: "Vietnam Airlines",
    country: "Vietnam",
    region: "Asia-Pacific",
    description:
      "Vietnam Airlines is Vietnam's national carrier, serving domestic and international routes across Asia, Europe, and Australia.",
  },
  {
    code: "AM",
    name: "Aeromexico",
    country: "Mexico",
    region: "Latin America",
    description:
      "Aeromexico is Mexico's flag carrier, based in Mexico City with service across the Americas, Europe, and Asia.",
  },
  {
    code: "CM",
    name: "Copa Airlines",
    country: "Panama",
    region: "Latin America",
    description:
      "Copa Airlines is Panama's full-service carrier, connecting the Americas through Panama City.",
  },
  {
    code: "UL",
    name: "SriLankan Airlines",
    country: "Sri Lanka",
    region: "Asia-Pacific",
    description:
      "SriLankan Airlines is Sri Lanka's flag carrier, known for hospitality and regional connectivity.",
  },
  {
    code: "OZ",
    name: "Asiana Airlines",
    country: "South Korea",
    region: "Asia-Pacific",
    description:
      "Asiana Airlines is a South Korean carrier serving Asia, North America, Australia, and Europe.",
  },
  {
    code: "LA",
    name: "LATAM Airlines",
    country: "Latin America",
    region: "Latin America",
    description:
      "LATAM Airlines is a major Latin American airline group with routes across South America, North America, Europe, and Oceania.",
  },
  {
    code: "SQ",
    name: "Singapore Airlines",
    country: "Singapore",
    region: "Asia-Pacific",
    description:
      "Singapore Airlines is a premium global carrier based in Singapore with extensive long-haul connectivity.",
  },
  {
    code: "N0",
    name: "Norse Atlantic Airways",
    country: "Norway",
    region: "Europe",
    description:
      "Norse Atlantic Airways is a Norwegian long-haul airline operating Boeing 787 routes across the Atlantic.",
  },
  {
    code: "FI",
    name: "Icelandair",
    country: "Iceland",
    region: "Europe",
    description:
      "Icelandair is Iceland's flag carrier, connecting Europe and North America through Reykjavik.",
  },
];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function resolveTier(code: string): CarrierTier {
  if (CHARTER_CODES.has(code)) return "charter";
  if (LOW_COST_CODES.has(code)) return "low-cost";
  if (REGIONAL_CODES.has(code)) return "regional";
  return "full-service";
}

function buildRoutesForAirline(
  airline: RawAirline
): AirlineGuide["popularRoutes"] {
  if (airline.region === "North America") {
    return [
      { from: "New York", to: "London", label: "New York - London", estimate: "$485*" },
      { from: "Miami", to: "Dubai", label: "Miami - Dubai", estimate: "$742*" },
      { from: "Los Angeles", to: "Tokyo", label: "Los Angeles - Tokyo", estimate: "$695*" },
      { from: "Chicago", to: "Cancun", label: "Chicago - Cancun", estimate: "$288*" },
      { from: "San Francisco", to: "Delhi", label: "San Francisco - Delhi", estimate: "$812*" },
      { from: "Houston", to: "Mexico City", label: "Houston - Mexico City", estimate: "$244*" },
    ];
  }
  if (airline.region === "Europe") {
    return [
      { from: "New York", to: "London", label: "New York - London", estimate: "$468*" },
      { from: "Boston", to: "Paris", label: "Boston - Paris", estimate: "$492*" },
      { from: "Chicago", to: "Frankfurt", label: "Chicago - Frankfurt", estimate: "$540*" },
      { from: "Miami", to: "Madrid", label: "Miami - Madrid", estimate: "$515*" },
      { from: "Toronto", to: "Rome", label: "Toronto - Rome", estimate: "$558*" },
      { from: "Los Angeles", to: "Amsterdam", label: "Los Angeles - Amsterdam", estimate: "$612*" },
    ];
  }
  if (airline.region === "Middle East & Africa") {
    return [
      { from: "New York", to: "Dubai", label: "New York - Dubai", estimate: "$710*" },
      { from: "Washington", to: "Cairo", label: "Washington - Cairo", estimate: "$688*" },
      { from: "Miami", to: "Doha", label: "Miami - Doha", estimate: "$765*" },
      { from: "London", to: "Johannesburg", label: "London - Johannesburg", estimate: "$640*" },
      { from: "Chicago", to: "Amman", label: "Chicago - Amman", estimate: "$724*" },
      { from: "Boston", to: "Nairobi", label: "Boston - Nairobi", estimate: "$795*" },
    ];
  }
  if (airline.region === "Latin America") {
    return [
      { from: "Miami", to: "Bogota", label: "Miami - Bogota", estimate: "$312*" },
      { from: "Houston", to: "Mexico City", label: "Houston - Mexico City", estimate: "$258*" },
      { from: "New York", to: "Lima", label: "New York - Lima", estimate: "$445*" },
      { from: "Orlando", to: "San Juan", label: "Orlando - San Juan", estimate: "$219*" },
      { from: "Los Angeles", to: "Guadalajara", label: "Los Angeles - Guadalajara", estimate: "$265*" },
      { from: "Dallas", to: "Cancun", label: "Dallas - Cancun", estimate: "$279*" },
    ];
  }
  return [
    { from: "Los Angeles", to: "Tokyo", label: "Los Angeles - Tokyo", estimate: "$685*" },
    { from: "San Francisco", to: "Singapore", label: "San Francisco - Singapore", estimate: "$790*" },
    { from: "New York", to: "Delhi", label: "New York - Delhi", estimate: "$810*" },
    { from: "Seattle", to: "Seoul", label: "Seattle - Seoul", estimate: "$725*" },
    { from: "Vancouver", to: "Hong Kong", label: "Vancouver - Hong Kong", estimate: "$748*" },
    { from: "Sydney", to: "Bangkok", label: "Sydney - Bangkok", estimate: "$530*" },
  ];
}

function resolveCabins(tier: CarrierTier): string[] {
  if (tier === "low-cost") return ["Standard Economy", "Extra Legroom / Upfront"];
  if (tier === "charter") return ["Semi-Private Cabin"];
  if (tier === "regional") return ["Main Cabin", "Regional First"];
  return ["Economy", "Premium Economy", "Business", "First"];
}

export const AIRLINE_GUIDES: AirlineGuide[] = RAW_AIRLINES.map((item) => {
  const slug = slugify(item.name);
  const tier = resolveTier(item.code);
  return {
    ...item,
    slug,
    flightSlug: `${slug}-${item.code.toLowerCase()}`,
    tier,
    title: `Book ${item.name} Flights`,
    hubs: [`Primary ${item.country} Hub`, "International Connecting Gateways"],
    popularRoutes: buildRoutesForAirline(item),
    cabinClasses: resolveCabins(tier),
  };
});

export const AIRLINE_REGIONS: ("All" | AirlineRegion)[] = [
  "All",
  "North America",
  "Europe",
  "Asia-Pacific",
  "Middle East & Africa",
  "Latin America",
];

export function getAirlineByFlightSlug(
  flightSlug: string
): AirlineGuide | undefined {
  return AIRLINE_GUIDES.find(
    (airline) =>
      airline.flightSlug === flightSlug || airline.slug === flightSlug
  );
}
