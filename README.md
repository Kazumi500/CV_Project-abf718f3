<p align="center">
  <img src="./public/logo.svg" width="100" alt="CV Builder logo" />
</p>

<h1 align="center">CV Builder</h1>

<p align="center">
  Interactive resume builder — fill, preview, print.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=for-the-badge" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&style=for-the-badge" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Lisense-MIT-green?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge" alt="PRs welcome" />
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#deploy">Deploy</a>
</p>

---

## Features

- **Per-section editing** — toggle between edit and view mode for each section
- **Submit All / Edit All** — control every section at once
- **Print to PDF** — native browser print with clean `@media print` styles
- **State lifted to parent** — React props pattern, centralized state in `App.jsx`

## Getting Started

```bash
git clone https://github.com/username/CV_Project-abf718f3.git
cd CV_Project-abf718f3
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
├── components/
│   ├── GeneralInfo.jsx    # Name, email, phone
│   ├── Education.jsx      # School, title, date
│   ├── Experience.jsx     # Company, position, responsibilities, dates
│   └── CVPreview.jsx      # Print/PDF view
├── App.jsx                # State management, layout
├── App.css                # Styles + @media print rules
└── main.jsx               # Entry point
```

## How It Works

| Mode   | Shows        | Action                    |
| ------ | ------------ | ------------------------- |
| `edit` | Input fields | User fills in data        |
| `view` | Display text | User reads submitted data |

**Submit** locks the data and switches to view. **Edit** unlocks it with previous values restored.

## Deploy

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

```bash
npm run deploy
```

> Make sure `vite.config.js` has `base: "/your-repo-name/"` set correctly.

## Built With

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
