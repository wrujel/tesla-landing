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
import DemoDrive from "../src/pages/demo-drive.astro";
import Index from "../src/pages/index.astro";
import Learn, { getStaticPaths as learnPaths } from "../src/pages/learn/[id].astro";
import Menu from "../src/pages/menu.astro";
import Order, { getStaticPaths as orderPaths } from "../src/pages/order/[id].astro";
import Shop from "../src/pages/shop.astro";
import { orders, owner, vehicles } from "../src/data/account";
import { energyProducts, lineup, vehicles as vehicleLineup } from "../src/data/lineup";
import { locations, menuGroups, questions } from "../src/data/menu";
import { energyLinks, pageLinks, vehicleLinks } from "../src/data/navigation";
import { details, orders as builds } from "../src/data/orders";
import { categories, formatPrice, products } from "../src/data/shop";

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
  const vehicle = {
    id: "model-3",
    name: "Model 3",
    kind: "vehicle",
    description: "Lease from $399/mo",
    descriptionHref: "/order/model-3",
    image: "https://example.com/model-3.jpg",
  };

  it("links a vehicle to its order page and the demo drive form", async () => {
    const html = await render(ProductSection, { props: vehicle });

    expect(html).toContain("Model 3");
    expect(html).toContain('src="https://example.com/model-3.jpg"');
    expect(html).toMatch(/<a href="\/order\/model-3"[^>]*underline[^>]*>Lease from \$399\/mo<\/a>/);
    expect(html).toMatch(/<a href="\/order\/model-3"[^>]*>Order Now<\/a>/);
    expect(html).toMatch(/<a href="\/demo-drive#model-3"[^>]*>Demo Drive<\/a>/);
  });

  it("links an energy product to its details and leaves a plain description plain", async () => {
    const html = await render(ProductSection, {
      props: { id: "powerwall", name: "Powerwall", kind: "energy", description: "Backup" },
    });

    expect(html).toMatch(/<a href="\/learn\/powerwall"[^>]*>Learn More<\/a>/);
    expect(html).not.toContain("Demo Drive");
    expect(html).not.toContain("underline");
    expect(html).toContain("Powerwall mounted on a garage wall");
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

  it("lists the nav links in the order of the sections", async () => {
    const html = await render(Index);

    const sections = [...html.matchAll(/<section id="([^"]+)"/g)].map(([, id]) => id);
    const nav = html.slice(html.indexOf('aria-label="Products"'), html.indexOf('aria-label="Site"'));
    const links = [...nav.matchAll(/href="\/#([^"]+)"/g)].map(([, id]) => id);

    expect(sections).toEqual(["home", ...links, "accessories"]);
  });

  it("has no placeholder links", async () => {
    const html = await render(Index);

    expect(html).not.toContain('href="#"');
    expect(html).not.toMatch(/<a(?![^>]*href=)[^>]*>/);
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
    const [html, ...pages] = await Promise.all([Menu, Index, Shop, Account, DemoDrive].map((page) => render(page)));
    const targets: Record<string, string> = { "/": pages[0], "/shop": pages[1], "/account": pages[2], "/demo-drive": pages[3] };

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

describe("order pages", () => {
  it("exist for every product, with the default build's total", async () => {
    expect(orderPaths().map(({ params }) => params.id)).toEqual(lineup.map(({ id }) => id));

    for (const { props } of orderPaths()) {
      const { options } = builds[props.item.id];
      const html = await render(Order, { props });
      const total = options.reduce((sum, { choices }) => sum + choices[0].price, 0);

      expect(html).toContain(`<title>Order ${props.item.name} | Tesla Landing</title>`);
      expect(html).toContain(`id="order-total">${formatPrice(total)}</output>`);
      expect(html.match(/<input[^>]*\schecked[\s>]/g)?.length).toBe(options.length);
    }
  });

  it("list stock for vehicles only, priced from the build", async () => {
    for (const { props } of orderPaths()) {
      const { options, stock } = builds[props.item.id];
      const html = await render(Order, { props });

      expect(html.includes('id="inventory"')).toBe(props.item.kind === "vehicle");
      for (const { trim, paint } of stock ?? []) {
        expect(options.map(({ id }) => id)).toEqual(["trim", "paint", "interior"]);
        expect(html).toContain(`${options[0].choices[trim].label}, ${options[1].choices[paint].label}`);
        expect(html).toContain(formatPrice(options[0].choices[trim].price + options[1].choices[paint].price));
      }
    }
  });
});

describe("learn pages", () => {
  it("exist for every energy product and lead to its order page", async () => {
    expect(learnPaths().map(({ params }) => params.id)).toEqual(energyProducts.map(({ id }) => id));

    for (const { props } of learnPaths()) {
      const html = await render(Learn, { props });

      expect(html).toContain(details[props.item.id].summary);
      expect(html).toContain(`href="/order/${props.item.id}"`);
    }
  });
});

describe("demo drive page", () => {
  it("offers every vehicle at the locations that do demo drives", async () => {
    const html = await render(DemoDrive);

    for (const { id } of vehicleLineup) expect(html).toContain(`data-model="${id}"`);
    for (const { name, demoDrives } of locations) {
      expect(html.includes(`<option value="${name}"`)).toBe(Boolean(demoDrives));
    }
  });
});
