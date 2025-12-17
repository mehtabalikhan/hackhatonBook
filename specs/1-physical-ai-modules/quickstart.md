# Quickstart: Physical AI & Humanoid Robotics Modules

**Feature**: Physical AI & Humanoid Robotics Modules
**Date**: 2025-12-16
**Branch**: 1-physical-ai-modules

## Getting Started

This guide will help you set up the Docusaurus documentation site for the Physical AI & Humanoid Robotics educational modules.

### Prerequisites

- Node.js v18 or higher
- npm or yarn package manager
- Git (for version control)

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** to `http://localhost:3000` to view the documentation site.

### Project Structure

The educational content is organized as follows:

```
docs/
├── modules/
│   ├── module-1/
│   │   ├── chapter-1.md
│   │   └── chapter-2.md
│   ├── module-2/
│   │   ├── chapter-1.md
│   │   └── chapter-2.md
│   ├── module-3/
│   │   ├── chapter-1.md
│   │   └── chapter-2.md
│   └── module-4/
│       ├── chapter-1.md
│       └── chapter-2.md
├── intro.md
└── ...
```

### Adding Content

To add or modify content for the modules:

1. Navigate to the appropriate module directory in `docs/modules/`
2. Edit the existing chapter files or create new ones following the naming convention
3. Update the `sidebars.js` file to include new pages in the navigation

### Building for Production

To build the site for deployment:

```bash
npm run build
```

The built site will be in the `build/` directory and can be served statically.

### Deployment

The site is configured for deployment to GitHub Pages. After building, the output can be deployed to your preferred static hosting service.

### Configuration

The site configuration is in `docusaurus.config.js`. You can customize:

- Site metadata (title, description, favicon)
- Navigation items
- Theme settings
- Plugin configurations
- Deployment settings