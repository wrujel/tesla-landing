// Made-up builds, prices and specs for the simulated order and product pages.

export interface Choice {
  label: string;
  detail?: string;
  /** Whole US dollars, added to the total when chosen. */
  price: number;
  /** Paint color, for choices that recolor the car. */
  swatch?: string;
}

export interface OptionGroup {
  id: string;
  label: string;
  /** The first choice is the default. */
  choices: Choice[];
}

export interface Order {
  options: OptionGroup[];
  delivery: string;
  /** Cars ready to go, by index into the trim and paint choices. */
  stock?: { trim: number; paint: number; place: string }[];
}

export interface Details {
  summary: string;
  features: { title: string; text: string }[];
  specs: { label: string; value: string }[];
}

const paint = (included: string): OptionGroup => {
  const colors = [
    { label: "Stealth Grey", price: 0, swatch: "#5b6068" },
    { label: "Pearl White", price: 1000, swatch: "#f7f8f9" },
    { label: "Deep Blue", price: 1000, swatch: "#1f4a9c" },
    { label: "Solid Black", price: 1500, swatch: "#23272f" },
    { label: "Ultra Red", price: 2000, swatch: "#b3162a" },
  ];
  const first = colors.find(({ label }) => label === included)!;
  return {
    id: "paint",
    label: "Paint",
    choices: [{ ...first, price: 0 }, ...colors.filter((color) => color !== first)],
  };
};

const interior: OptionGroup = {
  id: "interior",
  label: "Interior",
  choices: [
    { label: "All Black", price: 0 },
    { label: "Black and White", price: 1000 },
  ],
};

export const orders: Record<string, Order> = {
  "model-3": {
    options: [
      {
        id: "trim",
        label: "Trim",
        choices: [
          { label: "Rear-Wheel Drive", detail: "272 mi range, 5.8 s 0-60 mph", price: 38990 },
          { label: "Long Range", detail: "341 mi range, 4.2 s 0-60 mph", price: 47490 },
          { label: "Performance", detail: "303 mi range, 2.9 s 0-60 mph", price: 54990 },
        ],
      },
      paint("Stealth Grey"),
      interior,
    ],
    delivery: "3 to 5 weeks",
    stock: [
      { trim: 1, paint: 4, place: "Austin South Lamar" },
      { trim: 0, paint: 1, place: "Round Rock" },
      { trim: 2, paint: 3, place: "Austin South Lamar" },
    ],
  },
  "model-y": {
    options: [
      {
        id: "trim",
        label: "Trim",
        choices: [
          { label: "Long Range", detail: "320 mi range, 4.8 s 0-60 mph", price: 44990 },
          { label: "Performance", detail: "279 mi range, 3.5 s 0-60 mph", price: 51490 },
        ],
      },
      paint("Pearl White"),
      interior,
    ],
    delivery: "2 to 4 weeks",
    stock: [
      { trim: 0, paint: 2, place: "Round Rock" },
      { trim: 1, paint: 4, place: "Austin South Lamar" },
      { trim: 0, paint: 0, place: "Austin South Lamar" },
    ],
  },
  "model-s": {
    options: [
      {
        id: "trim",
        label: "Trim",
        choices: [
          { label: "All-Wheel Drive", detail: "402 mi range, 3.1 s 0-60 mph", price: 74990 },
          { label: "Plaid", detail: "359 mi range, 1.99 s 0-60 mph", price: 89990 },
        ],
      },
      paint("Solid Black"),
      interior,
    ],
    delivery: "4 to 6 weeks",
    stock: [
      { trim: 1, paint: 4, place: "Austin South Lamar" },
      { trim: 0, paint: 0, place: "Round Rock" },
    ],
  },
  "model-x": {
    options: [
      {
        id: "trim",
        label: "Trim",
        choices: [
          { label: "All-Wheel Drive", detail: "335 mi range, 3.8 s 0-60 mph", price: 79990 },
          { label: "Plaid", detail: "326 mi range, 2.5 s 0-60 mph", price: 94990 },
        ],
      },
      paint("Pearl White"),
      interior,
    ],
    delivery: "5 to 7 weeks",
    stock: [
      { trim: 0, paint: 0, place: "Austin South Lamar" },
      { trim: 1, paint: 2, place: "Round Rock" },
    ],
  },
  "solar-panels": {
    options: [
      {
        id: "size",
        label: "System size",
        choices: [
          { label: "4.8 kW", detail: "12 panels, for bills around $100 a month", price: 12600 },
          { label: "8 kW", detail: "20 panels, for bills around $170 a month", price: 20200 },
          { label: "12 kW", detail: "30 panels, for bills around $260 a month", price: 29400 },
        ],
      },
      {
        id: "storage",
        label: "Backup",
        choices: [
          { label: "No Powerwall", price: 0 },
          { label: "One Powerwall", price: 8400 },
          { label: "Two Powerwalls", price: 15900 },
        ],
      },
    ],
    delivery: "6 to 10 weeks",
  },
  "solar-roof": {
    options: [
      {
        id: "size",
        label: "Roof size",
        choices: [
          { label: "1,500 sq ft", detail: "6.1 kW of solar tiles", price: 46500 },
          { label: "2,200 sq ft", detail: "8.9 kW of solar tiles", price: 63800 },
          { label: "3,000 sq ft", detail: "12.2 kW of solar tiles", price: 84200 },
        ],
      },
      {
        id: "storage",
        label: "Backup",
        choices: [
          { label: "One Powerwall", price: 8400 },
          { label: "Two Powerwalls", price: 15900 },
        ],
      },
    ],
    delivery: "10 to 16 weeks",
  },
  powerwall: {
    options: [
      {
        id: "quantity",
        label: "Units",
        choices: [
          { label: "One", detail: "13.5 kWh, covers the essentials", price: 9300 },
          { label: "Two", detail: "27 kWh, covers most homes", price: 16800 },
          { label: "Three", detail: "40.5 kWh, covers homes with central air", price: 24100 },
        ],
      },
      {
        id: "mounting",
        label: "Mounting",
        choices: [
          { label: "Garage wall", price: 0 },
          { label: "Outdoor wall", detail: "With a weather cover", price: 350 },
          { label: "Floor", price: 200 },
        ],
      },
    ],
    delivery: "4 to 8 weeks",
  },
};

export const details: Record<string, Details> = {
  "solar-panels": {
    summary: "Low-profile panels that turn the roof you already have into a power source.",
    features: [
      { title: "Sits close to the roof", text: "Hidden mounts and all-black panels keep the array flush, with no visible grid lines from the street." },
      { title: "Sized to your bill", text: "Pick a system by what you pay each month. Most homes cover the bulk of their use with 20 panels." },
      { title: "Tracks itself", text: "The app shows what the roof makes, what the house uses and what goes back to the grid." },
    ],
    specs: [
      { label: "Panel output", value: "400 W" },
      { label: "Panel size", value: "74.4 x 41.2 in" },
      { label: "Installation", value: "1 to 2 days" },
      { label: "Warranty", value: "25 years" },
    ],
  },
  "solar-roof": {
    summary: "Glass solar tiles and matching steel tiles that replace your roof instead of sitting on it.",
    features: [
      { title: "A roof first", text: "Every tile keeps out wind, hail and fire like a premium roof, whether or not it makes power." },
      { title: "No panels in sight", text: "Solar and steel tiles look the same from the ground, so the whole roof reads as one surface." },
      { title: "Works after dark", text: "Each Solar Roof ships with Powerwall, which stores daytime power for the evening." },
    ],
    specs: [
      { label: "Tile output", value: "72 W" },
      { label: "Hail rating", value: "Class 3" },
      { label: "Installation", value: "5 to 7 days" },
      { label: "Warranty", value: "25 years" },
    ],
  },
  powerwall: {
    summary: "A home battery that stores solar or grid power and takes over when the grid goes down.",
    features: [
      { title: "Switches over on its own", text: "Powerwall detects an outage and picks up the load in a fraction of a second. Clocks don't even reset." },
      { title: "Lowers the bill", text: "It charges when power is cheap and runs the house when rates peak." },
      { title: "Grows with the house", text: "Start with one unit and add up to two more when you need them." },
    ],
    specs: [
      { label: "Capacity", value: "13.5 kWh" },
      { label: "Continuous power", value: "11.5 kW" },
      { label: "Size", value: "43.3 x 24 x 7.6 in" },
      { label: "Warranty", value: "10 years" },
    ],
  },
};
