console.log('Welcome to npm-learn!');
console.log('This is your main application file.');

function greet(name) {
    return `Hello, ${name}! Welcome to npm.`;
}

console.log(greet('Developer'));

module.exports = { greet };