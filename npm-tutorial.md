# NPM Tutorial - Learn by Doing

## What is NPM?
NPM (Node Package Manager) is the world's largest software registry. It helps you:
- Install and manage JavaScript packages
- Share your own code with others
- Manage project dependencies
- Run scripts and automate tasks

## Core Concepts

### 1. package.json
The heart of any npm project. It contains:
- Project metadata (name, version, description)
- Dependencies list
- Scripts for automation
- Configuration settings

### 2. Dependencies
Two types:
- **dependencies**: Required for your app to run in production
- **devDependencies**: Only needed during development (testing, building, etc.)

### 3. node_modules
Directory where npm installs all packages. Usually gitignored.

### 4. package-lock.json
Locks exact versions of dependencies for consistent installs across machines.

## Essential NPM Commands

### Installing Packages
```bash
# Install a package and save to dependencies
npm install express

# Install as dev dependency
npm install --save-dev jest

# Install globally (available system-wide)
npm install -g nodemon

# Install specific version
npm install react@17.0.2

# Install from package.json
npm install
```

### Managing Packages
```bash
# Update packages
npm update

# Remove a package
npm uninstall express

# Check outdated packages
npm outdated

# List installed packages
npm list

# View package info
npm info express
```

### Running Scripts
```bash
# Run a script defined in package.json
npm run scriptname

# Common shortcuts
npm start    # runs "start" script
npm test     # runs "test" script
```

### Publishing & Sharing
```bash
# Login to npm registry
npm login

# Publish your package
npm publish

# Update version
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0
```

## Hands-On Examples

Let's practice with real examples in this project!

### Example 1: Adding a Web Server
We'll install Express.js to create a simple web server.

### Example 2: Adding Development Tools
We'll install tools like nodemon for auto-restarting and prettier for code formatting.

### Example 3: Creating Custom Scripts
We'll add useful scripts to automate common tasks.

## Tips & Best Practices

1. **Always commit package-lock.json** - Ensures everyone gets same versions
2. **Use exact versions for critical deps** - Prevents breaking changes
3. **Keep dependencies minimal** - Don't install what you don't need
4. **Audit regularly** - Run `npm audit` to check for vulnerabilities
5. **Use npm scripts** - Automate repetitive tasks
6. **Understand semantic versioning**:
   - ^1.2.3 = Compatible with 1.x.x
   - ~1.2.3 = Compatible with 1.2.x
   - 1.2.3 = Exact version only

## Common Problems & Solutions

### "npm command not found"
→ Install Node.js (includes npm): https://nodejs.org

### "EACCES permission denied"
→ Don't use sudo. Configure npm to use a different directory for global packages.

### Package vulnerabilities
→ Run `npm audit fix` to automatically fix issues

### Conflicting versions
→ Delete node_modules and package-lock.json, then `npm install`

Ready to practice? Let's start coding!