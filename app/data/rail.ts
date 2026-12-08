import { BRAND_NAME } from "./homepage";

export interface RailServicePageData {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  heroSubtitle: string;
  cardTitle: string;
  cardIntro: string;
  highlights: {
    title: string;
    description: string;
    icon: "search" | "support" | "calendar" | "route";
  }[];
  steps: string[];
  notice: string;
}

export const RAIL_PAGES: Record<string, RailServicePageData> = {
  "train-booking": {
    slug: "train-booking",
    breadcrumbLabel: "Train Booking",
    eyebrow: "TRAIN BOOKING",
    title: "Book train tickets with confidence",
    heroSubtitle:
      "Search rail routes, compare available options, and get support for Amtrak, VIA Rail, and city-to-city train travel.",
    cardTitle: "Book train tickets with confidence",
    cardIntro:
      `Use ${BRAND_NAME} to compare rail routes, travel dates, passenger needs, and booking options. Our advisors can help with schedules, ticket rules, changes, cancellations, and trip planning.`,
    highlights: [
      {
        title: "Simple route search",
        description:
          "Enter your departure and arrival stations, choose travel dates, and compare rail options in one place.",
        icon: "search",
      },
      {
        title: "Advisor support",
        description:
          "Get help with ticket rules, passenger details, schedule choices, and booking questions before you confirm.",
        icon: "support",
      },
    ],
    steps: [
      "Search your origin, destination, travel date, and passenger count.",
      "Compare train options by timing, route, estimated fare, and provider.",
      "Speak with support to confirm current availability and booking rules.",
    ],
    notice: "Rail fares and rules vary by route, date, and provider.",
  },
  "train-deals": {
    slug: "train-deals",
    breadcrumbLabel: "Train Deals",
    eyebrow: "TRAIN DEALS",
    title: "Find rail deals for your next trip",
    heroSubtitle:
      "Compare flexible dates and popular city pairs to find better-value rail options for regional and long-distance journeys.",
    cardTitle: "Find rail deals for your next trip",
    cardIntro:
      `Use ${BRAND_NAME} to compare rail routes, travel dates, passenger needs, and booking options. Our advisors can help with schedules, ticket rules, changes, cancellations, and trip planning.`,
    highlights: [
      {
        title: "Flexible dates",
        description:
          "Check nearby dates and departure times to find rail fares that fit your schedule and budget.",
        icon: "calendar",
      },
      {
        title: "Popular routes",
        description:
          "Review commonly booked rail corridors for quick weekend trips, family travel, and business travel.",
        icon: "route",
      },
    ],
    steps: [
      "Search your preferred route and date.",
      "Review available departures and estimated fares.",
      "Speak with support to confirm current availability and booking rules.",
    ],
    notice: "Rail fares and rules vary by route, date, and provider.",
  },
  "train-schedules": {
    slug: "train-schedules",
    breadcrumbLabel: "Train Schedules",
    eyebrow: "TRAIN SCHEDULES",
    title: "Check rail timetables & departures",
    heroSubtitle:
      "Review morning, afternoon, and overnight train departure windows across major North American rail corridors.",
    cardTitle: "Plan around reliable station departures",
    cardIntro:
      `Use ${BRAND_NAME} to review rail timetables, transfer windows, and station connections before locking in your trip. Our advisors help match train times with flights, hotels, and onward car rentals.`,
    highlights: [
      {
        title: "Departure windows",
        description:
          "Compare express and regional train timings so you arrive in the city center right when you need to.",
        icon: "calendar",
      },
      {
        title: "Transfer guidance",
        description:
          "Get human support coordinating multi-segment rail connections and realistic layover buffers.",
        icon: "support",
      },
    ],
    steps: [
      "Share your departure city, arrival station, and preferred travel window.",
      "Review morning, midday, and evening rail schedule options.",
      "Speak with support to confirm current departure times and seat availability.",
    ],
    notice: "Rail schedules and platform times vary by route, date, and provider.",
  },
  "train-support": {
    slug: "train-support",
    breadcrumbLabel: "24/7 Train Support",
    eyebrow: "24/7 TRAIN SUPPORT",
    title: "24/7 rail booking & trip support",
    heroSubtitle:
      "Connect anytime with real human travel advisors for rail ticket questions, schedule changes, and itinerary assistance.",
    cardTitle: "Dedicated human assistance for rail travelers",
    cardIntro:
      "When your travel plans shift, talking to a real person saves hours. Our 24/7 rail support desk helps travelers review ticket flexibility, adjust departure dates, and handle special travel requests.",
    highlights: [
      {
        title: "Live itinerary changes",
        description:
          "Get immediate guidance on modifying departure times, upgrading seating classes, or handling delays.",
        icon: "support",
      },
      {
        title: "Clear fare conditions",
        description:
          "Understand refundable vs. value ticket policies and baggage allowances before making changes.",
        icon: "search",
      },
    ],
    steps: [
      "Have your booking reference or planned rail corridor ready.",
      "Call our 24/7 support line to review eligible ticket adjustments.",
      "Confirm updated travel details directly with an advisor.",
    ],
    notice: "Change and refund eligibility depends on ticket class and rail operator rules.",
  },
  "family-train-travel": {
    slug: "family-train-travel",
    breadcrumbLabel: "Family Train Travel",
    eyebrow: "FAMILY TRAIN TRAVEL",
    title: "Easy rail travel for the whole family",
    heroSubtitle:
      "Plan stress-free family journeys with spacious seating, scenic routes, and convenient city-center arrivals.",
    cardTitle: "Comfortable, spacious rail trips together",
    cardIntro:
      `Train travel gives families room to move, generous luggage flexibility, and zero highway traffic. Use ${BRAND_NAME} to plan group-friendly seating and kid-friendly departure times.`,
    highlights: [
      {
        title: "Adjacent family seating",
        description:
          "Coordinate table seating and group reservations so parents and children stay seated together.",
        icon: "route",
      },
      {
        title: "Flexible family planning",
        description:
          "Compare child, senior, and multi-passenger fare options with real advisor guidance.",
        icon: "support",
      },
    ],
    steps: [
      "Enter your family's route, travel dates, and total passenger count.",
      "Compare spacious coach, sleeper, and family-friendly departure windows.",
      "Call our advisors to arrange adjacent seating and luggage guidance.",
    ],
    notice: "Child discounts and group seating options vary by route and rail provider.",
  },
  "business-train-travel": {
    slug: "business-train-travel",
    breadcrumbLabel: "Business Train Travel",
    eyebrow: "BUSINESS TRAIN TRAVEL",
    title: "Productive rail travel for business",
    heroSubtitle:
      "Arrive directly in downtown business districts with quiet cars, onboard Wi-Fi, and flexible ticket rules.",
    cardTitle: "Work seamlessly from station to station",
    cardIntro:
      `Skip airport security lines and long transfers. ${BRAND_NAME} helps business travelers compare high-speed express trains, Business Class amenities, and flexible change policies.`,
    highlights: [
      {
        title: "Downtown-to-downtown speed",
        description:
          "Compare express rail corridors that drop you steps away from major commercial centers.",
        icon: "route",
      },
      {
        title: "Flexible business fares",
        description:
          "Choose refundable or same-day changeable ticket options when meeting times move.",
        icon: "calendar",
      },
    ],
    steps: [
      "Select your business corridor and preferred arrival time.",
      "Compare Business Class, Quiet Car, and First Class rail cabins.",
      "Speak with our desk to lock in flexible corporate-friendly itineraries.",
    ],
    notice: "Business Class amenities and Wi-Fi availability vary by train and route.",
  },
};
