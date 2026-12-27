// Made-up owner data for the simulated account.

import { products } from "./shop";

export const owner = {
  firstName: "Alex",
  name: "Alex Rivera",
  email: "alex.rivera@example.com",
  phone: "(555) 010-0142",
  address: "2140 Juniper Lane, Austin, TX 78704",
  payment: "Visa ending in 4242",
  memberSince: "March 2021",
};

export const vehicles = [
  {
    name: "Midnight",
    model: "Model 3 Long Range",
    color: "#23272f",
    battery: 78,
    range: 266,
    odometer: 18432,
    status: "Parked at home",
    software: "2026.44.3",
  },
  {
    name: "Polar Bear",
    model: "Model Y Performance",
    color: "#f7f8f9",
    battery: 46,
    range: 129,
    odometer: 7915,
    status: "Charging, 38 min left",
    software: "2026.44.3",
  },
];

export const chargingSessions = [
  { date: "Dec 22, 2026", place: "Home", vehicle: "Midnight", energy: 31, cost: 4.03 },
  { date: "Dec 19, 2026", place: "Supercharger, Waco, TX", vehicle: "Polar Bear", energy: 52, cost: 18.72 },
  { date: "Dec 15, 2026", place: "Home", vehicle: "Polar Bear", energy: 44, cost: 5.72 },
  { date: "Dec 11, 2026", place: "Supercharger, San Marcos, TX", vehicle: "Midnight", energy: 38, cost: 13.68 },
  { date: "Dec 6, 2026", place: "Home", vehicle: "Midnight", energy: 27, cost: 3.51 },
  { date: "Dec 2, 2026", place: "Home", vehicle: "Polar Bear", energy: 48, cost: 6.24 },
];

const order = (id: string, date: string, status: string, productIds: string[]) => {
  const items = productIds.map((productId) => products.find((product) => product.id === productId)!);
  return {
    id,
    date,
    status,
    items: items.map((item) => item.name),
    total: items.reduce((sum, item) => sum + item.price, 0),
  };
};

export const orders = [
  order("RN-118204", "Dec 18, 2026", "In transit", ["hoodie", "mug"]),
  order("RN-114377", "Oct 3, 2026", "Delivered", ["floor-liners"]),
  order("RN-109842", "Jun 27, 2026", "Delivered", ["wall-connector", "key-card"]),
];
