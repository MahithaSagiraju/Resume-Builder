# ResumeCraft — Professional Resume Builder

A modern, fully responsive resume builder web application built with React, Vite, and Tailwind CSS. Create professional resumes with live preview, multiple templates, PDF export, drag-and-drop reordering, and automatic local storage.

![ResumeCraft](https://img.shields.io/badge/React-19-blue) ![Vite](https://img.shields.io/badge/Vite-8-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan)

## Features

- **Dynamic Form Builder** — Personal info, skills, education, experience, projects, certifications
- **Live Preview** — Side-by-side form and A4 resume preview (mobile toggle)
- **3 Professional Templates** — Modern Professional, Minimal Elegant, Creative Dark
- **PDF Download** — High-quality A4 export via html2pdf.js
- **Drag & Drop** — Reorder list items and resume sections (`@hello-pangea/dnd`, API-compatible with react-beautiful-dnd)
- **Profile Image Upload** — Circular avatar in all templates
- **Dark / Light Mode** — Persisted in localStorage
- **Auto-Save** — Resume data saved locally on every change
- **Form Validation** — React Hook Form with inline errors
- **Progress Indicator** — Track resume completion percentage

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, testimonials |
| `/builder` | Main resume builder (form + preview) |
| `/templates` | Template gallery with live previews |
| `/about` | About page and tech stack |

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS 4
- Redux Toolkit (state management)
- React Router DOM 7
- React Hook Form
- Framer Motion
- html2pdf.js
- @hello-pangea/dnd (drag & drop)
- React Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone or navigate to project directory
cd "resume builder"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── forms/          # PersonalInfoForm, SkillsForm, etc.
│   ├── layout/         # Navbar, Footer, ThemeToggle
│   ├── resume/         # Preview, PDF, DragDrop, etc.
│   └── ui/             # LoadingSpinner
├── pages/              # Landing, Builder, Gallery, About
├── templates/          # Modern, Minimal, Creative resume layouts
├── store/              # Redux slices (resume, theme, ui)
├── hooks/              # useAutoSave, useThemeEffect
├── utils/              # PDF export, validation, constants
└── index.css           # Tailwind + global styles
```

## Usage Tips

1. **Start at `/builder`** — Sample data is pre-filled; edit or replace with your info.
2. **Switch templates** — Use the template picker in the toolbar; data is preserved.
3. **Reorder sections** — Drag items in "Section Order" and within each list (skills, jobs, etc.).
4. **Download PDF** — Click "Download PDF" when preview looks correct.
5. **Clear data** — "Clear All" resets to sample data (with confirmation).

## Local Storage Keys

- `resumecraft_resume_data` — Full resume JSON
- `resumecraft_theme` — `light` or `dark`
- `resumecraft_template` — `modern`, `minimal`, or `creative`

## License

MIT — Free to use for personal and commercial projects.
