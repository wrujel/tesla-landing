<div align='center'>

  [![demo][demo]][demo-link]
  [![status][status]][status-link]
  [![test][tests]][tests-link]

</div>

<div align='center'>
  <a href='/'>
    <img
      src='screenshot.webp'
      alt='Tesla-inspired landing page with a night driving video background, model navigation, and an Experience Tesla headline above a Demo Drive button.'
      width='100%'
    />
  </a>
</div>

<div align='center'>
  <h1>Tesla Landing with Astro</h1>
</div>

<div align='center'>

  [![Astro][astro]][astro-link]
  [![TypeScript][typescript]][typescript-link]
  [![Tailwind CSS][tailwindcss]][tailwindcss-link]

</div>

<div align='center'>
  A landing page inspired by Tesla's official website, built with Astro, TypeScript and Tailwind CSS. A video-backed hero opens onto snap-scrolling showcases for Model 3, Model Y, Model S, Model X, Solar Panels, Solar Roof, Powerwall and accessories, with a backdrop-blurred header that recolors per section through an IntersectionObserver. Simulated order, demo drive, shop, account and menu pages round it out with made-up data.

  [Demo][demo-link] · [Report issue](/issues) · [Suggest something](/issues)
</div>

## Table of Contents

- [Table of Contents](#table-of-contents)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running locally](#running-locally)
  - [Build](#build)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Demo](#demo)
- [Contributing](#contributing)
- [License](#license)

## Features

- [x] Tesla-inspired landing page design
- [x] Smooth snap scrolling between sections
- [x] Video background on hero section
- [x] Interactive navigation with backdrop blur effect, visible over dark and bright video frames
- [x] Navigation links that scroll to each section, from any page
- [x] Section-aware header color changes using IntersectionObserver
- [x] Product showcase sections for Model 3, Model Y, Model S, Model X
- [x] Solar Panels, Solar Roof and Powerwall sections
- [x] Accessories section
- [x] Simulated shop with category filters and a cart kept in localStorage
- [x] Simulated account with garage, charging history, orders and profile
- [x] Menu page with every link, locations and support questions
- [x] Responsive design with Tailwind CSS
- [x] Custom Gotham SSm A font
- [x] Reusable ProductSection component with configurable props
- [x] CTA buttons (Order Now / Demo Drive / Learn More) that lead to simulated pages
- [x] Order page per product, with options, a running total and cars in stock
- [x] Demo drive form and detail pages for the energy products
- [x] Sections and navigation built from one list, so their order always matches
- [x] Built with Astro for fast static site generation
- [x] TypeScript strict mode
- [x] Unit tests with Vitest

## Tech Stack

- [Astro](https://astro.build/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## Getting Started

### Prerequisites

- Node.js 24 (Astro 7 needs at least 22.23.4)
- pnpm 11

### Installation

```bash
git clone https://github.com/wrujel/tesla-landing.git
cd tesla-landing
pnpm install
```

### Running locally

```bash
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321) with your browser to see the result.

### Build

```bash
pnpm build
```

| Command              | Action                                           |
| :------------------- | :----------------------------------------------- |
| `pnpm install`       | Installs dependencies                            |
| `pnpm dev`           | Starts local dev server at `localhost:4321`      |
| `pnpm build`         | Build your production site to `./dist/`          |
| `pnpm preview`       | Preview your build locally, before deploying     |
| `pnpm astro ...`     | Run CLI commands like `astro add`, `astro check` |
| `pnpm test`          | Runs the unit tests                              |
| `pnpm test:coverage` | Runs the unit tests with a coverage report       |

## Environment Variables

This project does not require any environment variables for basic usage.

## Project Structure

```
/
├── public/
│   ├── favicon.svg
│   └── screenshot.png
├── src/
│   ├── components/
│   │   ├── CarIllustration.astro
│   │   ├── ChargeSection.astro
│   │   ├── LandingHeader.astro
│   │   ├── LineupVisual.astro
│   │   ├── Logo.astro
│   │   ├── MainSection.astro
│   │   ├── PowerwallScene.astro
│   │   ├── ProductIllustration.astro
│   │   └── ProductSection.astro
│   ├── data/
│   │   ├── account.ts
│   │   ├── lineup.ts
│   │   ├── menu.ts
│   │   ├── navigation.ts
│   │   ├── orders.ts
│   │   └── shop.ts
│   ├── layouts/
│   │   ├── Layout.astro
│   │   └── PageLayout.astro
│   ├── pages/
│   │   ├── learn/[id].astro
│   │   ├── order/[id].astro
│   │   ├── account.astro
│   │   ├── demo-drive.astro
│   │   ├── index.astro
│   │   ├── menu.astro
│   │   └── shop.astro
│   ├── scripts/
│   │   └── cart.ts
│   └── styles/
│       └── global.css
├── tests/
├── astro.config.mjs
├── netlify.toml
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── vitest.config.ts
```

## Demo

You can check out the demo:

[![Demo][demo]][demo-link]

## Contributing

Contributions are welcome! If you have suggestions or find bugs, please open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the [MIT License](LICENSE).

---

<!-- Badges -->
[astro]: https://img.shields.io/badge/Astro-0C1222?style=for-the-badge&logo=astro&logoColor=FDFDFE
[typescript]: https://img.shields.io/badge/Typescript-007ACC?style=for-the-badge&logo=typescript&logoColor=white&color=blue
[tailwindcss]: https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white

<!-- Badge links -->
[astro-link]: https://astro.build/
[typescript-link]: https://www.typescriptlang.org/
[tailwindcss-link]: https://tailwindcss.com/

<!-- Status badges -->
[demo]: https://img.shields.io/badge/🚀%20Live%20Demo-Click%20Here-blue?style=for-the-badge
[demo-link]: https://sage-daffodil-4904c3.netlify.app/
[status]: https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fwrujel%2Fmonitor-repos%2Fmain%2Fdata%2Ftesla-landing.json
[status-link]: https://github.com/wrujel/monitor-repos
[tests]: https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fwrujel%2Fmonitor-tests%2Fmain%2Fdata%2Ftesla-landing.json
[tests-link]: https://github.com/wrujel/monitor-tests
