import { energyProducts, vehicles, type LineupItem } from "./lineup";

export interface NavLink {
  label: string;
  href: string;
}

// The leading slash makes the section links work from the other pages too.
const toSection = ({ id, name }: LineupItem): NavLink => ({ label: name, href: `/#${id}` });

export const vehicleLinks = vehicles.map(toSection);
export const energyLinks = energyProducts.map(toSection);

export const pageLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Account", href: "/account" },
  { label: "Menu", href: "/menu" },
];
