const chalk = require('chalk');
const axios = require('axios');

console.log(chalk.blue.bold('NPM Demo - Using Installed Packages'));
console.log(chalk.green('✓ chalk') + ' - For colorful console output');
console.log(chalk.yellow('✓ axios') + ' - For making HTTP requests');

async function getRandomJoke() {
    try {
        console.log(chalk.cyan('\nFetching a programming joke...'));
        const response = await axios.get('https://official-joke-api.appspot.com/jokes/programming/random');
        const joke = response.data[0];
        
        console.log(chalk.magenta('\n' + joke.setup));
        setTimeout(() => {
            console.log(chalk.green.bold(joke.punchline + ' 😄\n'));
        }, 2000);
    } catch (error) {
        console.log(chalk.red('Failed to fetch joke:', error.message));
    }
}

function showColorDemo() {
    console.log(chalk.red('\n🎨 Color Demo:'));
    console.log(chalk.red('Error messages'));
    console.log(chalk.yellow('Warnings'));
    console.log(chalk.green('Success messages'));
    console.log(chalk.blue('Information'));
    console.log(chalk.magenta('Special highlights'));
    console.log(chalk.bgBlue.white(' Background colors '));
    console.log(chalk.bold.underline('Styled text'));
}

showColorDemo();
getRandomJoke();