export interface CarRentalPartner {
  code: string;
  slug: string;
  brandName: string;
  title: string;
  coverage: string;
  description: string;
  highlights: string[];
  fleetTypes: { category: string; sampleModel: string; dailyRate: number }[];
}

export const CAR_RENTAL_PARTNERS: CarRentalPartner[] = [
  {
    code: "ZE",
    slug: "hertz",
    brandName: "Hertz",
    title: "Book Hertz Rentals",
    coverage: "USA / Global",
    description:
      "A leading global car rental company offering premium vehicles, luxury collections, and corporate rental solutions across thousands of airport and neighborhood locations.",
    highlights: [
      "Hertz Gold Plus Rewards expedited airport pickup",
      "Wide luxury, EV, and corporate fleet availability",
      "Flexible one-way & airport-to-city drop-offs",
    ],
    fleetTypes: [
      { category: "Economy / Compact", sampleModel: "Toyota Corolla or similar", dailyRate: 44 },
      { category: "Midsize SUV", sampleModel: "Nissan Rogue or similar", dailyRate: 62 },
      { category: "Premium / Luxury", sampleModel: "BMW 3 Series or similar", dailyRate: 98 },
    ],
  },
  {
    code: "ET",
    slug: "enterprise",
    brandName: "Enterprise",
    title: "Book Enterprise Rentals",
    coverage: "USA / Global",
    description:
      "Known for exceptional customer service and the 'We'll Pick You Up' guarantee, offering a massive fleet of everyday vehicles, trucks, and SUVs.",
    highlights: [
      "Neighborhood & major airport branch coverage",
      "Extensive selection of SUVs, sedans, and pickup trucks",
      "Dedicated customer care for extended & weekend trips",
    ],
    fleetTypes: [
      { category: "Standard Sedan", sampleModel: "Hyundai Sonata or similar", dailyRate: 48 },
      { category: "Full-Size SUV", sampleModel: "Chevrolet Tahoe or similar", dailyRate: 79 },
      { category: "Minivan / Family", sampleModel: "Chrysler Pacifica or similar", dailyRate: 74 },
    ],
  },
  {
    code: "AL",
    slug: "alamo",
    brandName: "Alamo",
    title: "Book Alamo Rentals",
    coverage: "USA / Global",
    description:
      "Focused on leisure travelers, offering hassle-free, low-cost car rentals for family vacations with self-serve kiosks at major destinations.",
    highlights: [
      "Self-serve check-in kiosks for faster airport departure",
      "Family-friendly minivans, crossovers, and convertibles",
      "Transparent leisure rates with unlimited mileage options",
    ],
    fleetTypes: [
      { category: "Midsize Car", sampleModel: "Mazda3 or similar", dailyRate: 41 },
      { category: "Family SUV", sampleModel: "Ford Edge or similar", dailyRate: 59 },
      { category: "Minivan", sampleModel: "Dodge Grand Caravan or similar", dailyRate: 69 },
    ],
  },
  {
    code: "ZI",
    slug: "avis",
    brandName: "Avis",
    title: "Book Avis Rentals",
    coverage: "USA / Global",
    description:
      "Renowned for premium business travel and loyalty programs, offering high-quality vehicles and expedited services for frequent renters.",
    highlights: [
      "Avis Preferred mobile skip-the-counter pickup",
      "Well-maintained late-model sedans and executive SUVs",
      "Convenient downtown and airport terminal counters",
    ],
    fleetTypes: [
      { category: "Intermediate", sampleModel: "Volkswagen Jetta or similar", dailyRate: 46 },
      { category: "Standard SUV", sampleModel: "Ford Explorer or similar", dailyRate: 68 },
      { category: "Signature Sedan", sampleModel: "Audi A4 or similar", dailyRate: 94 },
    ],
  },
  {
    code: "ZD",
    slug: "budget",
    brandName: "Budget",
    title: "Book Budget Rentals",
    coverage: "USA / Global",
    description:
      "A value-oriented brand popular among leisure and budget-conscious travelers, offering reliable cars, SUVs, and moving trucks.",
    highlights: [
      "Competitive daily and weekly leisure rates",
      "Wide selection of economy cars, SUVs, and cargo vans",
      "Easy airport pickup across major U.S. & global hubs",
    ],
    fleetTypes: [
      { category: "Economy", sampleModel: "Kia Rio or similar", dailyRate: 36 },
      { category: "Compact SUV", sampleModel: "Hyundai Kona or similar", dailyRate: 52 },
      { category: "Full-Size Sedan", sampleModel: "Toyota Camry or similar", dailyRate: 55 },
    ],
  },
  {
    code: "ZL",
    slug: "national",
    brandName: "National",
    title: "Book National Rentals",
    coverage: "USA / Global",
    description:
      "Designed for frequent business travelers, featuring the Emerald Club which allows members to bypass the counter and choose their own vehicle.",
    highlights: [
      "Emerald Aisle vehicle choice at participating airports",
      "Streamlined drop-and-go return receipts",
      "Executive sedans and roomy business-class SUVs",
    ],
    fleetTypes: [
      { category: "Midsize Emerald", sampleModel: "Nissan Altima or similar", dailyRate: 52 },
      { category: "Executive SUV", sampleModel: "Jeep Grand Cherokee or similar", dailyRate: 76 },
      { category: "Luxury", sampleModel: "Cadillac XT5 or similar", dailyRate: 102 },
    ],
  },
  {
    code: "ZR",
    slug: "dollar",
    brandName: "Dollar",
    title: "Book Dollar Rentals",
    coverage: "USA / Global",
    description:
      "A family-friendly rental company offering affordable rates, reliable vehicles, and a straightforward rental process at major airport locations.",
    highlights: [
      "Budget-friendly airport pickup & drop-off counters",
      "Straightforward pricing for weekend & holiday travel",
      "Spacious sedans, SUVs, and 7-passenger family vans",
    ],
    fleetTypes: [
      { category: "Compact", sampleModel: "Nissan Versa or similar", dailyRate: 35 },
      { category: "Midsize SUV", sampleModel: "Chevrolet Equinox or similar", dailyRate: 54 },
      { category: "7-Seat Minivan", sampleModel: "Chrysler Voyager or similar", dailyRate: 67 },
    ],
  },
  {
    code: "ZT",
    slug: "thrifty",
    brandName: "Thrifty",
    title: "Book Thrifty Rentals",
    coverage: "USA / Global",
    description:
      "Geared towards cost-conscious leisure travelers, providing great deals on a wide selection of vehicles for vacations and long road trips.",
    highlights: [
      "Strong value on multi-day and weekly road trip rentals",
      "Fuel-efficient compact & hybrid fleet options",
      "Convenient in-terminal and shuttle airport branches",
    ],
    fleetTypes: [
      { category: "Economy", sampleModel: "Mitsubishi Mirage or similar", dailyRate: 33 },
      { category: "Standard", sampleModel: "Volkswagen Passat or similar", dailyRate: 45 },
      { category: "Crossover SUV", sampleModel: "Kia Sportage or similar", dailyRate: 56 },
    ],
  },
  {
    code: "SX",
    slug: "sixt",
    brandName: "Sixt",
    title: "Book Sixt Rentals",
    coverage: "USA / Global",
    description:
      "A premium international brand with a rapidly growing US presence, specializing in luxury cars, sports cars, and high-end SUVs at competitive prices.",
    highlights: [
      "Modern German & European luxury sedan and SUV fleet",
      "Convertibles and performance trims at major US gateways",
      "Digital mobile check-in and sleek branch lounges",
    ],
    fleetTypes: [
      { category: "Premium Compact", sampleModel: "BMW 2 Series or similar", dailyRate: 58 },
      { category: "Luxury SUV", sampleModel: "BMW X3 or similar", dailyRate: 88 },
      { category: "Executive Convertible", sampleModel: "BMW 4 Series or similar", dailyRate: 112 },
    ],
  },
  {
    code: "ZA",
    slug: "payless",
    brandName: "Payless",
    title: "Book Payless Rentals",
    coverage: "USA / Global",
    description:
      "Provides deep discounts and budget-friendly rental options for price-sensitive travelers, operating primarily in major tourist markets.",
    highlights: [
      "Low base rates tailored for vacationers",
      "Popular sun-and-leisure airport destinations",
      "Simple add-on coverage & extra driver options",
    ],
    fleetTypes: [
      { category: "Economy", sampleModel: "Chevrolet Spark or similar", dailyRate: 31 },
      { category: "Compact", sampleModel: "Ford Focus or similar", dailyRate: 36 },
      { category: "Midsize SUV", sampleModel: "Hyundai Tucson or similar", dailyRate: 51 },
    ],
  },
  {
    code: "FX",
    slug: "fox-rent-a-car",
    brandName: "Fox Rent A Car",
    title: "Book Fox Rent A Car Rentals",
    coverage: "USA / Global",
    description:
      "A discount car rental brand catering to budget travelers, offering a diverse fleet and aggressive pricing near major US airports.",
    highlights: [
      "Aggressive daily pricing near top US leisure airports",
      "Wide mix of economy cars, SUVs, and convertibles",
      "24-hour airport shuttle access at major hubs",
    ],
    fleetTypes: [
      { category: "Economy", sampleModel: "Kia Forte or similar", dailyRate: 32 },
      { category: "Standard SUV", sampleModel: "Jeep Compass or similar", dailyRate: 53 },
      { category: "Convertible", sampleModel: "Ford Mustang or similar", dailyRate: 78 },
    ],
  },
  {
    code: "AC",
    slug: "ace-rent-a-car",
    brandName: "Ace Rent A Car",
    title: "Book Ace Rent A Car Rentals",
    coverage: "USA / Global",
    description:
      "The largest chain of independent car rental operators, known for offering affordable rates and personalized, localized customer service.",
    highlights: [
      "Locally operated service with personal counter support",
      "Competitive rates at secondary & major tourist airports",
      "Flexible rental extensions by phone",
    ],
    fleetTypes: [
      { category: "Compact", sampleModel: "Nissan Sentra or similar", dailyRate: 34 },
      { category: "Full-Size", sampleModel: "Chevrolet Malibu or similar", dailyRate: 46 },
      { category: "Family SUV", sampleModel: "Toyota RAV4 or similar", dailyRate: 58 },
    ],
  },
  {
    code: "AD",
    slug: "advantage",
    brandName: "Advantage",
    title: "Book Advantage Rentals",
    coverage: "USA",
    description:
      "A value-focused agency providing economical rental options primarily catering to leisure and tourism markets at key US destinations.",
    highlights: [
      "Value-driven pricing across top US vacation airports",
      "Straightforward booking & quick key-pickup lanes",
      "Clean economy, midsize, and SUV travel options",
    ],
    fleetTypes: [
      { category: "Economy", sampleModel: "Hyundai Accent or similar", dailyRate: 33 },
      { category: "Midsize", sampleModel: "Toyota Corolla or similar", dailyRate: 41 },
      { category: "Midsize SUV", sampleModel: "Nissan Rogue or similar", dailyRate: 55 },
    ],
  },
];

export function getCarPartnerBySlug(
  slug: string
): CarRentalPartner | undefined {
  return CAR_RENTAL_PARTNERS.find((partner) => partner.slug === slug);
}
