# React TypeScript Project

A modern React TypeScript project with Tailwind CSS, Ant Design, i18n, ESLint, and Prettier.

## Features

- ⚡ **Vite** - Fast build tool and dev server
- ⚛️ **React 19** - Latest React with TypeScript
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🎯 **Ant Design** - Enterprise UI design language
- 🌍 **i18n** - Internationalization support
- 📝 **ESLint** - Code linting and quality
- 💅 **Prettier** - Code formatting
- 📦 **pnpm** - Fast, disk space efficient package manager

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- pnpm (install with `npm install -g pnpm`)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

### Development

Start the development server:

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

### Building

Build for production:

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

### Code Quality

Lint the code:

```bash
pnpm lint
```

Fix linting issues automatically:

```bash
pnpm lint:fix
```

Format code with Prettier:

```bash
pnpm format
```

## Project Structure

```
src/
├── App.tsx          # Main application component
├── main.tsx         # Application entry point
├── index.css        # Global styles with Tailwind
├── i18n.ts          # Internationalization configuration
└── assets/          # Static assets
```

## Configuration Files

- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `eslint.config.js` - ESLint configuration
- `.prettierrc` - Prettier configuration
- `tsconfig.json` - TypeScript configuration
- `vite.config.ts` - Vite configuration

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Fix ESLint issues automatically
- `pnpm format` - Format code with Prettier

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Ant Design** - UI component library
- **i18next** - Internationalization framework
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **pnpm** - Package manager

## Contributing

1. Follow the ESLint and Prettier configurations
2. Use TypeScript for type safety
3. Follow React best practices
4. Test your changes before submitting

## License

This project is open source and available under the [MIT License](LICENSE).
