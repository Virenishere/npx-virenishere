#!/usr/bin/env node

// card.js
// Entry point for the `virenishere` CLI.
// All user content lives in data.json - to update your card, edit that file only.
// All menu logic lives in utils/menu.js - keeping this file lean.
// Emoji-free version for maximum terminal compatibility.

const chalk = require("chalk");
const boxen = require("boxen");
const { showMenu, clearScreen, startSpinner, sleep, data } = require("./utils/menu");

/** Render the big welcome card on launch */
function showWelcomeCard() {
  const title = chalk.bold.green(data.name);
  const subtitle = chalk.cyan(data.title);
  const tagline = chalk.gray(data.tagline);

  const welcome =
    chalk.bold.magenta("[ ** ]  Welcome to my CLI Command  [ ** ]") +
    "\n\n" +
    title +
    "\n" +
    subtitle +
    "\n" +
    tagline +
    "\n\n" +
    chalk.gray("-".repeat(40)) +
    "\n\n" +
    chalk.white.bold("Card:  ") +
    chalk.red("npx ") +
    chalk.white("virenishere");

  console.log(
    boxen(welcome, {
      padding: 1,
      margin: 1,
      borderStyle: "double",
      borderColor: "green",
      align: "left",
    })
  );
}

/** Main async entry */
async function main() {
  clearScreen();

  // Animated loading intro
  const stop = startSpinner("Booting up your card");
  await sleep(800);
  stop();

  // Show welcome card
  showWelcomeCard();
  await sleep(800);

  // Launch interactive menu
  await showMenu();
}

main().catch((err) => {
  console.error(chalk.red("\nSomething went wrong:"), err.message);
  process.exit(1);
});