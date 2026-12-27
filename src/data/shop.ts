// Made-up catalog for the simulated shop.

export interface Category {
  id: string;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category["id"];
  detail: string;
  /** Whole US dollars. */
  price: number;
  badge?: string;
  soldOut?: boolean;
}

export const categories: Category[] = [
  { id: "charging", label: "Charging" },
  { id: "vehicle", label: "Vehicle Accessories" },
  { id: "apparel", label: "Apparel" },
  { id: "lifestyle", label: "Lifestyle" },
];

export const products: Product[] = [
  { id: "wall-connector", name: "Wall Connector", category: "charging", detail: "Up to 44 mi of range per hour", price: 450, badge: "Best seller" },
  { id: "mobile-connector", name: "Mobile Connector", category: "charging", detail: "20 ft cable, two adapters", price: 250 },
  { id: "phone-charger", name: "Wireless Phone Charger", category: "charging", detail: "15 W, brushed aluminum", price: 85, badge: "New" },
  { id: "floor-liners", name: "All-Weather Floor Liners", category: "vehicle", detail: "Model 3 and Model Y", price: 225 },
  { id: "roof-rack", name: "Roof Rack", category: "vehicle", detail: "Holds up to 150 lb", price: 475 },
  { id: "key-card", name: "Key Card 2-Pack", category: "vehicle", detail: "Pairs in under a minute", price: 40 },
  { id: "tee", name: "Plaid Mode Tee", category: "apparel", detail: "100% organic cotton", price: 35 },
  { id: "hoodie", name: "Corp Hoodie", category: "apparel", detail: "Heavyweight fleece", price: 90, badge: "New" },
  { id: "cap", name: "Curved Brim Cap", category: "apparel", detail: "Adjustable, one size", price: 30, soldOut: true },
  { id: "bottle", name: "Insulated Bottle", category: "lifestyle", detail: "24 oz stainless steel", price: 45 },
  { id: "mug", name: "Ceramic Mug", category: "lifestyle", detail: "12 oz, matte finish", price: 28 },
  { id: "diecast", name: "Diecast 1:18 Scale Car", category: "lifestyle", detail: "Opening doors and trunk", price: 195, badge: "Limited" },
];

export const formatPrice = (amount: number) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });
