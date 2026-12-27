import { afterEach, describe, expect, it, vi } from "vitest";

import { formatPrice, products } from "../src/data/shop";
import { cartCount, cartLines, cartTotal, loadCart, parseCart, saveCart, setQuantity } from "../src/scripts/cart";

const [first, second] = products.filter(({ soldOut }) => !soldOut);
const soldOut = products.find((product) => product.soldOut)!;

afterEach(() => vi.unstubAllGlobals());

describe("setQuantity", () => {
  it("adds, updates and removes a product without touching the original", () => {
    const empty = {};
    const one = setQuantity(empty, first.id, 1);
    const three = setQuantity(one, first.id, 3);

    expect(empty).toEqual({});
    expect(one).toEqual({ [first.id]: 1 });
    expect(three).toEqual({ [first.id]: 3 });
    expect(setQuantity(three, first.id, 0)).toEqual({});
  });

  it("caps the quantity and ignores unknown or sold out products", () => {
    expect(setQuantity({}, first.id, 1000)).toEqual({ [first.id]: 99 });
    expect(setQuantity({}, "nope", 1)).toEqual({});
    expect(setQuantity({}, soldOut.id, 1)).toEqual({});
  });
});

describe("cart totals", () => {
  it("counts items and adds up prices", () => {
    const cart = { [first.id]: 2, [second.id]: 1 };

    expect(cartLines(cart).map(({ product }) => product.id)).toEqual([first.id, second.id]);
    expect(cartCount(cart)).toBe(3);
    expect(cartTotal(cart)).toBe(first.price * 2 + second.price);
    expect(cartTotal({})).toBe(0);
  });

  it("formats prices with cents only when there are any", () => {
    expect(formatPrice(1450)).toBe("$1,450");
    expect(formatPrice(4.5)).toBe("$4.50");
  });
});

describe("stored cart", () => {
  it("drops corrupt storage and invalid entries", () => {
    expect(parseCart(null)).toEqual({});
    expect(parseCart("null")).toEqual({});
    expect(parseCart("{not json")).toEqual({});
    expect(parseCart(JSON.stringify({ [first.id]: 2, [second.id]: "3", nope: 1, [soldOut.id]: 1 }))).toEqual({
      [first.id]: 2,
    });
  });

  it("round-trips through localStorage", () => {
    const stored = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => stored.set(key, value),
    });

    expect(loadCart()).toEqual({});
    saveCart({ [first.id]: 2 });
    expect(loadCart()).toEqual({ [first.id]: 2 });
  });

  it("falls back to an empty cart when storage is blocked", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });

    expect(loadCart()).toEqual({});
    expect(() => saveCart({ [first.id]: 1 })).not.toThrow();
  });
});
