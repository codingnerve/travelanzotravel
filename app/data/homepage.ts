export interface QuickRoutePreset {
  label: string;
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
}

export interface PopularRouteDeal {
  id: string;
  city: string;
  country: string;
  routeCode: string;
  fromCity: string;
  toAirport: string;
  tripType: string;
  price: string;
  numericPrice: number;
  usualRange: string;
  valueLevel: "great" | "good" | "fair";
  valueLabel: string;
  image: string;
  imageAlt: string;
  flightDuration: string;
  airlineNote: string;
}

export interface AirlinePartner {
  id: string;
  name: string;
  region: string;
}

export interface TrustPillar {
  number: string;
  title: string;
  description: string;
  icon: "globe" | "phone" | "dollar" | "tag";
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const BRAND_NAME = "TRAVELANZO TRAVEL TECHSOLUTIONS INC";
export const WEBSITE_DOMAIN = "travelanzotravel.com";
export const PHONE_DISPLAY = "(888) 501-9006";
export const PHONE_HREF = "tel:+18885019006";
export const SUPPORT_EMAIL = "support@travelanzotravel.com";
export const COMPANY_ADDRESS_LINE1 = "9901 Valley Ranch Pkwy E, Ste 1030";
export const COMPANY_ADDRESS_LINE2 = "Irving, TX 75063";
export const COMPANY_ADDRESS_FULL = `${COMPANY_ADDRESS_LINE1}, ${COMPANY_ADDRESS_LINE2}`;
export const PROMO_CODE = "HELLO50";

export const QUICK_ROUTE_PRESETS: QuickRoutePreset[] = [
  {
    label: "New York to London",
    from: "New York (JFK)",
    to: "London (LHR)",
    fromCode: "JFK",
    toCode: "LHR",
  },
  {
    label: "Los Angeles to Tokyo",
    from: "Los Angeles (LAX)",
    to: "Tokyo (HND)",
    fromCode: "LAX",
    toCode: "HND",
  },
  {
    label: "Miami to Dubai",
    from: "Miami (MIA)",
    to: "Dubai (DXB)",
    fromCode: "MIA",
    toCode: "DXB",
  },
];

export const FEATURED_PARTNERS: AirlinePartner[] = [
  { id: "etihad", name: "Etihad Airways", region: "Middle East" },
  { id: "turkish", name: "Turkish Airlines", region: "Europe & Asia" },
  { id: "saudia", name: "Saudia", region: "Middle East" },
  { id: "british", name: "British Airways", region: "United Kingdom" },
  { id: "emirates", name: "Emirates", region: "Global" },
  { id: "singapore", name: "Singapore Airlines", region: "Asia-Pacific" },
  { id: "lufthansa", name: "Lufthansa", region: "Europe" },
  { id: "airfrance", name: "Air France", region: "Europe" },
  { id: "srilankan", name: "SriLankan Airlines", region: "South Asia" },
  { id: "malaysia", name: "Malaysia Airlines", region: "Southeast Asia" },
  { id: "qatar", name: "Qatar Airways", region: "Global" },
  { id: "delta", name: "Delta Air Lines", region: "North America" },
];

export const POPULAR_ROUTES: PopularRouteDeal[] = [
  {
    id: "vancouver",
    city: "Vancouver",
    country: "Canada",
    routeCode: "MIA - YVR",
    fromCity: "Miami (MIA)",
    toAirport: "Vancouver (YVR)",
    tripType: "ROUND TRIP",
    price: "$447*",
    numericPrice: 447,
    usualRange: "Similar flights usually cost between $1,030 - $1,378.",
    valueLevel: "great",
    valueLabel: "Below typical fare",
    image: "/images/dest-vancouver.jpg",
    imageAlt: "Vancouver harbor and coastal mountain skyline at golden hour",
    flightDuration: "6h 15m avg • Flexible dates",
    airlineNote: "Includes carry-on guidance & live rebooking assistance",
  },
  {
    id: "san-francisco",
    city: "San Francisco",
    country: "United States",
    routeCode: "MIA - SFO",
    fromCity: "Miami (MIA)",
    toAirport: "San Francisco (SFO)",
    tripType: "ROUND TRIP",
    price: "$370*",
    numericPrice: 370,
    usualRange: "Similar flights usually cost between $900 - $998.",
    valueLevel: "great",
    valueLabel: "Below typical fare",
    image: "/images/dest-san-francisco.jpg",
    imageAlt: "Golden Gate Bridge in warm morning sunlight over San Francisco Bay",
    flightDuration: "5h 45m avg • Direct & 1-stop",
    airlineNote: "Morning & red-eye cabin options available by phone",
  },
  {
    id: "toronto",
    city: "Toronto",
    country: "Canada",
    routeCode: "MIA - YTO",
    fromCity: "Miami (MIA)",
    toAirport: "Toronto (YTO)",
    tripType: "ROUND TRIP",
    price: "$317*",
    numericPrice: 317,
    usualRange: "Similar flights usually cost between $1,073 - $1,338.",
    valueLevel: "great",
    valueLabel: "Below typical fare",
    image: "/images/dest-toronto.jpg",
    imageAlt: "Toronto skyline and CN Tower seen across the waterfront park",
    flightDuration: "3h 10m avg • Daily departures",
    airlineNote: "Ideal for weekend & family multi-traveler itineraries",
  },
  {
    id: "seattle",
    city: "Seattle",
    country: "United States",
    routeCode: "MIA - SEA",
    fromCity: "Miami (MIA)",
    toAirport: "Seattle (SEA)",
    tripType: "ROUND TRIP",
    price: "$1,058*",
    numericPrice: 1058,
    usualRange: "Similar flights usually cost between $1,063 - $1,206.",
    valueLevel: "good",
    valueLabel: "Fair seasonal rate",
    image: "/images/dest-seattle.jpg",
    imageAlt: "Seattle skyline with the Space Needle and Mount Rainier at sunset",
    flightDuration: "6h 25m avg • Flexible cabin",
    airlineNote: "Ask an advisor about multi-city Pacific Northwest stops",
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    number: "01",
    title: "20+ Years of Experience",
    description:
      "Helping 40M+ travelers worldwide. Partnered with 1M+ verified hotels",
    icon: "globe",
  },
  {
    number: "02",
    title: "24/7 Travel Advisors",
    description: "Personalized planning and real human support, anytime",
    icon: "phone",
  },
  {
    number: "03",
    title: "Upfront Pricing",
    description: "Our prices include taxes and fees",
    icon: "dollar",
  },
  {
    number: "04",
    title: "Members Save More",
    description: "Join ClubMiles rewards program and save on every booking",
    icon: "tag",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "24/7 Support", href: "/support" },
      { label: "FAQs", href: "/faq" },
    ],
  },
  {
    heading: "Flight Services",
    links: [
      { label: "Flight Booking", href: "/booking" },
      { label: "Special Assistance", href: "/special-assistance" },
      { label: "Flight Deals", href: "/flight-deals" },
      { label: "Group Travel", href: "/group-travel" },
    ],
  },
  {
    heading: "Rail Services",
    links: [
      { label: "Train Booking", href: "/train-booking" },
      { label: "Train Deals", href: "/train-deals" },
      { label: "Train Schedules", href: "/train-schedules" },
      { label: "24/7 Train Support", href: "/train-support" },
      { label: "Family Train Travel", href: "/family-train-travel" },
      { label: "Business Train Travel", href: "/business-train-travel" },
    ],
  },
  {
    heading: "Car Rentals",
    links: [
      { label: "Car Rental Booking", href: "/cars" },
      { label: "Airport Car Rental", href: "/cars/hertz" },
      { label: "Luxury Car Rental", href: "/cars/sixt" },
      { label: "SUV Car Rental", href: "/cars/enterprise" },
      { label: "Long-Term Rental", href: "/cars/budget" },
    ],
  },
];
