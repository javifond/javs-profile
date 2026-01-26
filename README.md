# Javier Betancourth - Frontend Expert Portfolio

Professional portfolio built with **Astro 5.0**, designed for high performance, accessibility, and modern SEO standards. This project serves as a comprehensive showcase of 15+ years of experience in frontend engineering and management.

## 🚀 Key Features

- **Performance First**: Zero-JS by default using Astro's Islands architecture.
- **Multilingual Support**: Fully localized in English and Spanish (En/Es) using Astro's native i18n routing.
- **Modern Tech Stack**: Built with TypeScript, Tailwind CSS, and Astro Content Collections.
- **Advanced SEO**: 
  - Dynamic canonical URLs and hreflang tags.
  - JSON-LD Structured Data (Schema.org) for professional profile indexing.
  - Optimized meta tags for social sharing (Open Graph & Twitter).
- **Quality Assurance**: Integrated with **Biome** for lightning-fast linting/formatting and **Husky** for automated pre-commit checks.

## 🛠️ Project Structure

```text
/
├── src/
│   ├── components/     # Reusable UI components (Islands)
│   ├── content/        # Data-driven content (JSON collections for experiences, info, etc.)
│   ├── i18n/           # Localization utilities and translation dictionaries
│   ├── layouts/        # Base page templates and SEO wrapper
│   ├── pages/          # Routing logic (includes /es sub-directory)
│   └── styles/         # Global CSS and Tailwind configurations
├── public/             # Static assets (images, manifest, icons)
├── package.json        # Project metadata and pnpm workspace
└── biome.json          # Tooling configuration for linting/formatting
```

## 🧞 Commands

All commands are run from the root of the project using **pnpm**:

| Command | Action |
| :--- | :--- |
| `pnpm install` | Installs dependencies |
| `pnpm dev` | Starts local dev server at `localhost:4321` |
| `pnpm build` | Build your production site to `./dist/` |
| `pnpm preview` | Preview your build locally, before deploying |
| `pnpm lint` | Run Biome linting and formatting checks |
| `pnpm format` | Automatically fix formatting issues with Biome |

## 🛠 Development Workflow

This project uses **pnpm** and follows a strict quality gate:
1. **Commit Hooks**: Pre-commit hooks run `biome check --write` on staged files using Husky and lint-staged.
2. **Content Management**: All professional data is managed via JSON files in `src/content/`, providing a clean separation between data and presentation.

---

Built with ❤️ by [Javier Betancourth](https://github.com/javifond)
