// Made-up locations and answers for the simulated menu page.

import { energyLinks, vehicleLinks, type NavLink } from "./navigation";
import { categories } from "./shop";

export const menuGroups: { title: string; links: NavLink[] }[] = [
  { title: "Vehicles", links: [...vehicleLinks, { label: "Demo Drive", href: "/demo-drive" }] },
  { title: "Energy", links: energyLinks },
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      ...categories.map(({ id, label }) => ({ label, href: `/shop#${id}` })),
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Garage", href: "/account#garage" },
      { label: "Charging", href: "/account#charging" },
      { label: "Orders", href: "/account#orders" },
      { label: "Profile", href: "/account#profile" },
    ],
  },
];

export const locations = [
  { name: "Austin South Lamar", type: "Store and service", address: "1820 Canyon Oak Blvd", hours: "10 AM to 7 PM", demoDrives: true },
  { name: "Waco Riverside", type: "Supercharger, 16 stalls", address: "305 Riverside Pkwy", hours: "Open 24 hours" },
  { name: "San Marcos Outlet", type: "Supercharger, 24 stalls", address: "4015 Outlet Center Dr", hours: "Open 24 hours" },
  { name: "Round Rock", type: "Service center", address: "77 Limestone Way", hours: "8 AM to 6 PM", demoDrives: true },
];

export const questions = [
  { question: "How long does a demo drive take?", answer: "About 30 minutes, including a short walkthrough of the controls. Bring a valid driver's license." },
  { question: "How fast can I charge at home?", answer: "A Wall Connector adds up to 44 miles of range per hour. Most owners plug in overnight and wake up to a full battery." },
  { question: "Can Powerwall run my whole home?", answer: "One unit covers the essentials during an outage. Larger homes, or homes with central air, usually need two." },
  { question: "What is the return policy for shop orders?", answer: "Unused items can be returned within 30 days of delivery for a full refund." },
];
