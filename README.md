# npm-learn

A hands-on project for learning npm (Node Package Manager) through practical examples and exercises.

## Quick Start

```bash
# Clone the repository
git clone https://github.com/murr2k/npm-learn.git
cd npm-learn

# Install dependencies
npm install

# Run the examples
npm start           # Run main app
node demo.js        # Run colorful demo with API call
npm run dev         # Run with auto-restart
```

## What's Inside

- **npm-tutorial.md** - Comprehensive npm guide covering all essential concepts
- **index.js** - Main application file
- **demo.js** - Interactive demo showing installed packages in action
- **package.json** - Project configuration with useful scripts

## Available Scripts

```bash
npm start          # Run the main application
npm run dev        # Run with nodemon (auto-restart on changes)
npm test           # Run tests with Jest
npm run format     # Format code with Prettier
npm run hello      # Simple script example
npm run build      # Build example
```

## Learning Topics

- Package installation and management
- Dependencies vs devDependencies
- npm scripts and automation
- Semantic versioning
- Package publishing
- Security auditing
- Global vs local packages

## Dependencies Used

### Production
- **chalk** - Terminal string styling
- **axios** - HTTP client for API requests

### Development
- **nodemon** - Auto-restart on file changes
- **prettier** - Code formatting
- **jest** - Testing framework

## Exercises

1. Install a new package and use it in your code
2. Create a custom npm script
3. Update packages and check for vulnerabilities
4. Explore package.json configuration options
5. Practice with different installation flags

## Resources

- [npm Documentation](https://docs.npmjs.com/)
- [Node.js Official Site](https://nodejs.org/)
- [npm Tutorial](./npm-tutorial.md) (included in this repo)

## License

ISC