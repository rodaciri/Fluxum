# Fluxum

A lightweight, offline-first Progressive Web App (PWA) for jewelers and metalsmiths to calculate precious metal alloys quickly and accurately.

🔗 **Live App:** `https://rodaciri.github.io/Fluxum/`

<img width="731" height="673" alt="Screenshot from 2026-12-01 20-52-16" src="https://github.com/user-attachments/assets/a7604f44-d921-460a-be7c-cfd1b3fb4db7" />

## Features

- **Precious Metals:** Support for Silver, Gold, and Platinum.
- **Flexible Fineness:** Preset fineness options plus custom per-mille (`‰`) input.
- **Dynamic Alloying Elements:** Add or remove multiple alloying elements and lock individual proportions while adjusting the rest.
- **Weight Units:** Instant switching between grams (`g`), kilograms (`kg`), troy ounces (`ozt`), and pennyweights (`dwt`).
- **Multilingual:** Available in English, Spanish, Portuguese, French, and Chinese.
- **Light & Dark Mode:** Built-in theme toggle.
- **Offline & Installable (PWA):** Works without an internet connection and can be installed on mobile and desktop devices.

## Tech Stack

- HTML5 & CSS3 (Flexbox, Grid, `light-dark()`)
- [Alpine.js](https://alpinejs.dev/) (no build step required)
- Service Worker & Web App Manifest

## Run Locally

Since Fluxum uses plain HTML, CSS, and JavaScript, no build tools are needed:

1. Clone the repository:
   ```bash
   git clone [https://github.com/TU-USUARIO/fluxum.git](https://github.com/TU-USUARIO/fluxum.git)
   cd fluxum

2. Open the folder with any static local server (for example, VS Code Live Server or npx live-server).

## Contributing
Contributions are welcome! Feel free to open an issue or submit a pull request—especially for:

- Adding new languages to translations.js

- Improving accessibility or mobile UX

- Reporting bugs or calculation edge cases

- Adding a real unit conversion feature

- New feature: generate report (PDF)?.

## License
This project is licensed under the MIT License.
