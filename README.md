# Vibeship Academy

An interactive vibe coding education platform built with SvelteKit 5, Tailwind CSS v4, and TypeScript.

## Features

- **10+ Learning Modules**: From terminal basics to deployment
- **Interactive Components**: Terminal sandbox, code playground, quizzes
- **Gamification**: XP system, levels, achievements
- **Progress Tracking**: localStorage persistence across sessions
- **Deep Dives**: Optional modules on clean code, security, and maintainability
- **Badge System**: Certificate of completion for graduates

## Tech Stack

- **Framework**: SvelteKit 2 with Svelte 5 runes
- **Styling**: Tailwind CSS v4 with Vibeship Design System
- **Language**: TypeScript (strict mode)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/vibeship-academy.git
cd vibeship-academy

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the application.

## Project Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── interactive/     # Terminal, Code Playground, Quiz
│   │   ├── layout/          # Header, Sidebar, Footer
│   │   └── module/          # Module layout components
│   ├── stores/              # Svelte stores (progress, etc.)
│   └── types/               # TypeScript definitions
├── routes/
│   ├── learn/               # Learning modules
│   │   ├── terminal/
│   │   ├── claude-code/
│   │   ├── welcome/
│   │   ├── prd/
│   │   ├── architecture/
│   │   ├── deploy/
│   │   └── ...
│   ├── assessment/          # Skill assessment
│   └── progress/            # Progress dashboard
└── app.css                  # Global styles + Tailwind config
```

## Curriculum

### Core Modules
1. Terminal Fundamentals
2. Claude Code Integration
3. Welcome & First Win
4. PRD Writing
5. Project Architecture
6. Build & Deploy
7. Cloud Account Setup
8. Choosing Your Tools
9. IDE Configuration

### Deep Dives (Optional)
- Clean Code
- Maintainable Code
- Security Basics

### Graduation
- Badge & Certificate

## Development

```bash
# Run development server
npm run dev

# Type check
npm run check

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

The project is configured for Vercel deployment:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your repository to Vercel for automatic deployments.

## Design System

The project uses the Vibeship Design System:

- **Colors**: Teal accent (`#14b8a6`), dark backgrounds
- **Typography**: System fonts with monospace for code
- **Components**: Square/sharp aesthetic (no rounded corners)
- **Spacing**: Consistent padding/margins using Tailwind

## License

MIT

---

Built with Claude Code and the Vibeship workflow.
