import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";

import ChargeSection from "../src/components/ChargeSection.astro";
import LandingHeader from "../src/components/LandingHeader.astro";
import Logo from "../src/components/Logo.astro";
import MainSection from "../src/components/MainSection.astro";
import ProductSection from "../src/components/ProductSection.astro";
import Layout from "../src/layouts/Layout.astro";
import PageLayout from "../src/layouts/PageLayout.astro";
import Account from "../src/pages/account.astro";
import Index from "../src/pages/index.astro";
import Menu from "../src/pages/menu.astro";
import Shop from "../src/pages/shop.astro";
import { orders, owner, vehicles } from "../src/data/account";
import { locations, menuGroups, questions } from "../src/data/menu";
import { energyLinks, pageLinks, vehicleLinks } from "../src/data/navigation";
import { categories, products } from "../src/data/shop";

const render = async (component: Parameters<AstroContainer["renderToString"]>[0], options = {}) =>
  (await AstroContainer.create()).renderToString(component, options);

describe("Logo", () => {
  it("renders the Tesla logo link", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Logo);

    expect(html).toContain("<a");
    expect(html).toContain('data-header-color="white"');
    expect(html).toContain("<svg");
  });
});

describe("MainSection", () => {
  it("renders the hero with its video background", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(MainSection);

    expect(html).toContain("Experience Tesla");
    expect(html).toContain("Schedule a Demo Drive Today");
    expect(html).toContain("<video");
    expect(html).toContain("Homepage-Test_Drive-NA-Desktop.mp4");
  });
});

describe("ChargeSection", () => {
  it("renders the accessories section", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ChargeSection);

    expect(html).toContain("Accessories");
    expect(html).toContain("Shop Now");
    expect(html).toContain("Desktop_Accessories");
  });
});

describe("ProductSection", () => {
  const props = {
    title: "Model 3",
    description: "Lease from $399/mo",
    src: "https://example.com/model-3.jpg",
  };

  it("underlines the description by default", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProductSection, { props });

    expect(html).toContain("Model 3");
    expect(html).toContain("Lease from $399/mo");
    expect(html).toContain('src="https://example.com/model-3.jpg"');
    expect(html).toContain("underline underline-offset-[3px]");
  });

  it("omits the underline when underline is false", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProductSection, {
      props: { ...props, underline: false },
    });

    expect(html).not.toContain("underline underline-offset-[3px]");
  });
});

describe("LandingHeader", () => {
  it("renders both navs and the menu backdrop", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(LandingHeader);

    for (const link of ["Model S", "Model 3", "Model X", "Model Y", "Solar Roof", "Solar Panels", "Powerwall", "Shop", "Account", "Menu"]) {
      expect(html).toContain(link);
    }
    expect(html).toContain('id="landing-header"');
    expect(html).toContain('id="menu-backdrop"');
  });

  it("starts white and transparent, and links to sections and pages", async () => {
    const html = await render(LandingHeader);

    expect(html).toContain('data-tone="white"');
    expect(html).not.toContain("bg-white/85");
    expect(html).not.toContain('aria-current="page"');
    expect(html).not.toContain('href="#"');
    for (const { href } of [...vehicleLinks, ...energyLinks, ...pageLinks]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it("marks the current page and takes a solid background", async () => {
    const html = await render(LandingHeader, { props: { tone: "black", solid: true, current: "Shop" } });

    expect(html).toContain('data-tone="black"');
    expect(html).toContain("bg-white/85");
    expect(html.match(/aria-current="page"/g)?.length).toBe(1);
    expect(html).toMatch(/href="\/shop"[^>]*aria-current="page"/);
  });
});

describe("Layout", () => {
  it("renders the page title and slot content", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Layout, {
      props: { title: "Tesla Landing" },
      slots: { default: "<p>content</p>" },
    });

    expect(html).toContain("<title>Tesla Landing</title>");
    expect(html).toContain("<p>content</p>");
    expect(html).toContain('lang="en"');
  });
});

describe("index page", () => {
  it("renders every landing section", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Index);

    expect(html).toContain("<title>Tesla Landing</title>");
    expect(html.match(/landing-section/g)?.length).toBe(9);
    for (const title of ["Model 3", "Model Y", "Model S", "Model X", "Solar Panels", "Solar Roof", "Powerwall", "Accessories"]) {
      expect(html).toContain(title);
    }
  });

  it("has a section for every product link in the nav", async () => {
    const html = await render(Index);

    for (const { href } of [...vehicleLinks, ...energyLinks]) {
      expect(html).toMatch(new RegExp(`<section id="${href.replace("/#", "")}"`));
    }
  });
});

describe("PageLayout", () => {
  it("titles the page, marks it current and says it is simulated", async () => {
    const html = await render(PageLayout, { props: { title: "Shop" }, slots: { default: "<p>content</p>" } });

    expect(html).toContain("<title>Shop | Tesla Landing</title>");
    expect(html).toContain('aria-current="page"');
    expect(html).toContain("<p>content</p>");
    expect(html).toContain("This is a simulated page.");
  });
});

describe("shop page", () => {
  it("renders every product with an illustration and every category filter", async () => {
    const html = await render(Shop);

    for (const { id, name } of products) {
      expect(html).toContain(name);
      expect(html).toContain(`data-add="${id}"`);
    }
    for (const { id } of categories) {
      expect(html).toContain(`href="#${id}"`);
      expect(products.some(({ category }) => category === id)).toBe(true);
    }
    // An unknown id would leave an empty <svg> behind.
    expect(html).not.toMatch(/<svg[^>]*>\s*<\/svg>/);
    expect(html.match(/<button[^>]*\sdisabled[\s>]/g)?.length).toBe(products.filter(({ soldOut }) => soldOut).length);
  });
});

describe("account page", () => {
  it("renders the owner, vehicles and orders", async () => {
    const html = await render(Account);

    expect(html).toContain(`Hi, ${owner.firstName}`);
    expect(html).toContain(owner.email);
    for (const { name, battery } of vehicles) {
      expect(html).toContain(name);
      expect(html).toContain(`aria-valuenow="${battery}"`);
    }
    for (const { id } of orders) expect(html).toContain(id);
  });
});

describe("menu page", () => {
  it("renders the locations, the questions and only links that resolve", async () => {
    const [html, ...pages] = await Promise.all([Menu, Index, Shop, Account].map((page) => render(page)));
    const targets: Record<string, string> = { "/": pages[0], "/shop": pages[1], "/account": pages[2] };

    for (const { name } of locations) expect(html).toContain(name);
    for (const { question } of questions) expect(html).toContain(question);
    for (const { href } of menuGroups.flatMap(({ links }) => links)) {
      const [path, hash] = href.split("#");
      expect(html).toContain(`href="${href}"`);
      expect(targets).toHaveProperty([path]);
      // The shop filters by hash; everywhere else the hash is an element id.
      if (hash) expect(targets[path]).toContain(path === "/shop" ? `data-filter="${hash}"` : `id="${hash}"`);
    }
  });
});
