const image = (path: string) => `https://digitalassets.tesla.com/tesla-contents/image/upload/${path}`;

export interface LineupItem {
  /** Section id on the landing page, and the last part of the product's URLs. */
  id: string;
  name: string;
  kind: "vehicle" | "energy";
  description: string;
  /** Turns the description into a link. */
  descriptionHref?: string;
  /** Left out when the product has an illustration instead of a photo. */
  image?: string;
}

// The order here is the order of the landing sections and of the header links.
export const lineup: LineupItem[] = [
  {
    id: "model-3",
    name: "Model 3",
    kind: "vehicle",
    description: "Lease from $399/mo",
    descriptionHref: "/order/model-3",
    image: image("h_2560,w_4096,c_fit,f_auto,q_auto:best/Homepage-Model-3-Desktop-LHD"),
  },
  {
    id: "model-y",
    name: "Model Y",
    kind: "vehicle",
    description: "View Inventory",
    descriptionHref: "/order/model-y#inventory",
    image: image("h_2400,w_2880,c_fit,f_auto,q_auto:best/Homepage-Model-Y-Global-Desktop"),
  },
  {
    id: "model-s",
    name: "Model S",
    kind: "vehicle",
    description: "View Inventory",
    descriptionHref: "/order/model-s#inventory",
    image: image("f_auto,q_auto:best/Model-S-homepage-desktop"),
  },
  {
    id: "model-x",
    name: "Model X",
    kind: "vehicle",
    description: "View Inventory",
    descriptionHref: "/order/model-x#inventory",
    image: image("h_1800,w_2880,c_fit,f_auto,q_auto:best/Homepage-Model-X-Desktop-LHD"),
  },
  {
    id: "solar-panels",
    name: "Solar Panels",
    kind: "energy",
    description: "Lowest Cost Solar Panels in America",
    image: image("h_1800,w_2880,c_fit,f_auto,q_auto:best/425_HP_SolarPanels_D"),
  },
  {
    id: "solar-roof",
    name: "Solar Roof",
    kind: "energy",
    description: "Produce Clean Energy From Your Roof",
    image: image("h_1800,w_2880,c_fit,f_auto,q_auto:best/Homepage-SolarRoof-Desktop-Global"),
  },
  {
    id: "powerwall",
    name: "Powerwall",
    kind: "energy",
    description: "Keep Your Lights On During Outages",
  },
];

export const vehicles = lineup.filter(({ kind }) => kind === "vehicle");
export const energyProducts = lineup.filter(({ kind }) => kind === "energy");
