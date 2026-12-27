export interface NavLink {
  label: string;
  href: string;
}

// Each hash is the `id` of a section in src/pages/index.astro. The leading
// slash makes the links work from the other pages too.
export const vehicleLinks: NavLink[] = [
  { label: "Model S", href: "/#model-s" },
  { label: "Model 3", href: "/#model-3" },
  { label: "Model X", href: "/#model-x" },
  { label: "Model Y", href: "/#model-y" },
];

export const energyLinks: NavLink[] = [
  { label: "Solar Roof", href: "/#solar-roof" },
  { label: "Solar Panels", href: "/#solar-panels" },
  { label: "Powerwall", href: "/#powerwall" },
];

export const pageLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Account", href: "/account" },
  { label: "Menu", href: "/menu" },
];
