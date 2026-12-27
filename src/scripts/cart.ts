import { products } from "../data/shop";

/** Quantity by product id. */
export type Cart = Record<string, number>;

const STORAGE_KEY = "tesla-landing-cart";
const MAX_QUANTITY = 99;

const findProduct = (id: string) => products.find((product) => product.id === id && !product.soldOut);

export const setQuantity = (cart: Cart, id: string, quantity: number): Cart => {
  const { [id]: _, ...rest } = cart;
  if (!findProduct(id) || quantity < 1) return rest;
  return { ...cart, [id]: Math.min(quantity, MAX_QUANTITY) };
};

/** Drops anything that is not a positive quantity of a product we sell. */
export const parseCart = (stored: string | null): Cart => {
  try {
    const entries = Object.entries(JSON.parse(stored ?? "{}") ?? {});
    return entries.reduce<Cart>(
      (cart, [id, quantity]) => (Number.isInteger(quantity) ? setQuantity(cart, id, quantity as number) : cart),
      {},
    );
  } catch {
    return {};
  }
};

export const cartLines = (cart: Cart) =>
  products.filter(({ id }) => cart[id]).map((product) => ({ product, quantity: cart[product.id] }));

export const cartCount = (cart: Cart) => cartLines(cart).reduce((sum, { quantity }) => sum + quantity, 0);

export const cartTotal = (cart: Cart) =>
  cartLines(cart).reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

// Storage can be unavailable (private mode, blocked cookies). The cart then
// just lasts until the page is closed.
export const loadCart = (): Cart => {
  try {
    return parseCart(localStorage.getItem(STORAGE_KEY));
  } catch {
    return {};
  }
};

export const saveCart = (cart: Cart) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {}
};
