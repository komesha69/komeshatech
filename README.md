# Komesha Tech - Portfolio & Services Website

A modern, responsive portfolio and services website for Komesha Tech, showcasing expertise in web development, software development, trading, and hosting solutions.

## Project Overview

This is a professional portfolio website built with modern web technologies, featuring:
- Hero section with call-to-action
- Comprehensive service offerings (Web Development, Software Development, Trading Lab, Hosting)
- Portfolio/Projects showcase
- Skills and expertise display
- Client testimonials
- Contact form and lead generation
- FAQ section
- SEO optimized
- Analytics integration

## Getting Started

### Prerequisites

- Node.js (v16+) - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- npm or bun package manager

### Installation

```sh
# Step 1: Clone the repository
git clone https://github.com/komesha69/komeshatech.git

# Step 2: Navigate to the project directory
cd komeshatech

# Step 3: Install dependencies
npm install
# or
bun install

# Step 4: Start the development server
npm run dev
# or
bun run dev
```

The application will be available at `http://localhost:5173`

## Technologies

This project is built with:

- **Vite** - Fast build tool and dev server
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn-ui** - High-quality React components
- **React Router** - Client-side routing

## Project Structure

```
src/
├── components/        # Reusable React components
│   ├── ui/           # shadcn-ui components
│   ├── Navigation    # Navigation bar
│   ├── Hero          # Hero section
│   ├── About         # About section
│   ├── Services      # Service offerings
│   ├── Projects      # Portfolio projects
│   ├── Testimonials  # Client testimonials
│   └── ...
├── pages/            # Page components
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
├── assets/           # Images and static files
└── App.tsx           # Main app component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Editing the Code

### Local Development

Clone the repository and work locally with your preferred IDE:

```sh
git clone https://github.com/komesha69/komeshatech.git
cd komeshatech
npm install
npm run dev
```

### GitHub Web Editor

- Navigate to any file in the repository
- Click the "Edit" button (pencil icon)
- Make your changes and commit

### GitHub Codespaces

- Click "Code" button on the repository
- Select "Codespaces" tab
- Create a new Codespace
- Edit files and push changes

## Deployment

Build the project for production:

```sh
npm run build
```

The optimized build will be in the `dist/` directory, ready to deploy to any static hosting service.

## License

All rights reserved © Komesha Tech
