# Brutalist Developer Portfolio

A high-performance, modular portfolio website built with a "Brutalist" aesthetic.

## 🚀 Tech Stack

- **Framework:** [React](https://reactjs.org/) (Functional Components, Hooks)
- **Build Tool:** [Vite](https://vitejs.dev/) (Ultra-fast development server)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Utility-first CSS framework)
- **Icons:** [Lucide React](https://lucide.dev/) (Clean & consistent iconography)
- **Deployment:** Optimized for Vercel/Netlify/GitHub Pages.

## 📁 Project Structure

```text
portfolio/
├── src/
│   ├── components/       # UI Components (Header, Hero, Projects, etc.)
│   ├── data/             # Centralized content (portfolio.js)
│   ├── theme.js          # Brutalist design constants
│   ├── App.jsx           # Main assembly and logic
│   ├── main.jsx          # React entry point
│   └── index.css         # Tailwind directives & global styles
├── tailwind.config.js    # Tailwind configuration
├── vite.config.js        # Vite configuration
└── package.json          # Dependencies and scripts
```

## 🛠️ How to Run Locally

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Install Dependencies

Run the following command in your terminal:

```bash
npm install
```

### 3. Start Development Server

Launch the local development environment:

```bash
npm run dev
```

The website will be available at `http://localhost:5173`.

### 4. Build for Production

To generate a production-ready build:

```bash
npm run build
```

## 📝 Updating Content

All text content, project details, and social links are managed in `src/data/portfolio.js`. Simply edit that file to update your portfolio.
