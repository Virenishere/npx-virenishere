// utils/menu.js
// All menu handling, section rendering, and CLI UX helpers live here.
// Emoji-free version using ASCII-safe labels for maximum terminal compatibility.

const chalk = require("chalk");
const boxen = require("boxen");
const inquirer = require("inquirer");
const path = require("path");

// Load user content from data.json (single source of truth)
const data = require(path.join(__dirname, "..", "data.json"));

// ---------- Helper utilities ----------

/** Clear the terminal screen for a clean render every time */
function clearScreen() {
  process.stdout.write("\x1Bc");
}

/** Pause for `ms` milliseconds (works with await) */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Simple text spinner using ASCII characters only.
 * Returns a stop() function you must call when done.
 */
function startSpinner(text = "Loading") {
  const frames = ["|", "/", "-", "\\"];
  let i = 0;
  const interval = setInterval(() => {
    process.stdout.write(
      `\r${chalk.cyan(frames[i = ++i % frames.length])} ${chalk.gray(text)}`
    );
  }, 100);

  return function stop() {
    clearInterval(interval);
    process.stdout.write("\r" + " ".repeat(text.length + 4) + "\r");
  };
}

/** Wrap any content in a boxen box with a consistent style */
function box(content, opts = {}) {
  return boxen(content, {
    padding: 1,
    margin: 1,
    borderStyle: "round",
    borderColor: "cyan",
    ...opts,
  });
}

/** Print a colored section heading with a label tag */
function heading(label, text, color = "magenta") {
  console.log("\n" + chalk[color].bold(`[ ${label} ]  ${text}`) + "\n");
}

/** "Press Enter to continue" prompt before returning to menu */
async function pressEnterToContinue() {
  console.log();
  await inquirer.prompt([
    {
      type: "input",
      name: "continue",
      message: chalk.gray("Press Enter to go back to menu..."),
    },
  ]);
}

// ---------- Section renderers ----------

async function showAbout() {
  clearScreen();
  heading("ABOUT", "About Me", "yellow");

  const content =
    chalk.bold.green(data.name) +
    chalk.gray(" - ") +
    chalk.cyan(data.title) +
    "\n\n" +
    chalk.white(data.about);

  console.log(box(content, { borderColor: "yellow" }));
  await pressEnterToContinue();
}

async function showSkills() {
  clearScreen();
  heading("SKILLS", "Technical Skills", "green");

  let content = "";
  const categories = Object.keys(data.skills);

  categories.forEach((category, idx) => {
    content += chalk.bold.cyan(category + ":") + "\n";
    content +=
      "  " +
      data.skills[category]
        .map((skill) => chalk.green("> ") + chalk.white(skill))
        .join("\n  ");
    if (idx < categories.length - 1) content += "\n\n";
  });

  console.log(box(content, { borderColor: "green" }));
  await pressEnterToContinue();
}

async function showExperience() {
  clearScreen();
  heading("WORK", "Experience", "blue");

  let content = "";
  data.experience.forEach((exp, idx) => {
    content += chalk.bold.yellow(exp.role) + "\n";
    content +=
      chalk.cyan(exp.company) +
      chalk.gray("  |  ") +
      chalk.gray(exp.duration) +
      "\n";
    content += chalk.white(exp.description);
    if (idx < data.experience.length - 1)
      content += "\n\n" + chalk.gray("-".repeat(40)) + "\n\n";
  });

  console.log(box(content, { borderColor: "blue" }));
  await pressEnterToContinue();
}

async function showPortfolio() {
  clearScreen();
  heading("PROJECTS", "Portfolio & Socials", "magenta");

  let content = "";
  data.portfolio.forEach((project, idx) => {
    content += chalk.bold.green((idx + 1) + ". " + project.name) + "\n";
    content += chalk.white("   " + project.description) + "\n";
    content += chalk.cyan("   Link: " + project.link);
    if (idx < data.portfolio.length - 1) content += "\n\n";
  });

  // Social links section
  content += "\n\n" + chalk.gray("-".repeat(40)) + "\n\n";
  content += chalk.bold.magenta("Connect with me:") + "\n\n";
  Object.entries(data.social).forEach(([platform, link]) => {
    content +=
      chalk.bold.white("  " + platform.padEnd(10)) +
      chalk.cyan(link) +
      "\n";
  });

  console.log(box(content.trimEnd(), { borderColor: "magenta" }));
  await pressEnterToContinue();
}

async function showEducation() {
  clearScreen();
  heading("EDU", "Education", "cyan");

  const edu = data.education;
  const content =
    chalk.bold.yellow(edu.degree) +
    "\n" +
    chalk.cyan(edu.institution) +
    "\n" +
    chalk.gray(edu.duration);

  console.log(box(content, { borderColor: "cyan" }));
  await pressEnterToContinue();
}

function showGoodbye() {
  clearScreen();
  const msg =
    chalk.bold.green("Thanks for stopping by!") +
    "\n\n" +
    chalk.white("Stay in touch:") +
    "\n" +
    chalk.cyan(data.social.GitHub) +
    "\n" +
    chalk.cyan(data.social.LinkedIn) +
    "\n\n" +
    chalk.gray("Run ") +
    chalk.red("npx ") +
    chalk.white("virenishere") +
    chalk.gray(" anytime to see this card again.");

  console.log(box(msg, { borderColor: "green" }));
}

// ---------- Main menu loop ----------

async function showMenu() {
  let running = true;

  while (running) {
    clearScreen();

    const stop = startSpinner("Loading menu");
    await sleep(400);
    stop();

    clearScreen();
    console.log(
      box(
        chalk.bold.cyan("[ + ]  Interactive Menu") +
          "\n\n" +
          chalk.gray("Use arrow keys to navigate, Enter to select"),
        { borderColor: "cyan" }
      )
    );

    const { choice } = await inquirer.prompt([
      {
        type: "list",
        name: "choice",
        message: chalk.bold.white("What would you like to know?"),
        choices: [
          { name: "  About Me", value: "about" },
          { name: "  Skills", value: "skills" },
          { name: "  Experience", value: "experience" },
          { name: "  Portfolio & Socials", value: "portfolio" },
          { name: "  Education", value: "education" },
          new inquirer.Separator(),
          { name: "  Exit", value: "exit" },
        ],
      },
    ]);

    switch (choice) {
      case "about":
        await showAbout();
        break;
      case "skills":
        await showSkills();
        break;
      case "experience":
        await showExperience();
        break;
      case "portfolio":
        await showPortfolio();
        break;
      case "education":
        await showEducation();
        break;
      case "exit":
        running = false;
        showGoodbye();
        break;
    }
  }
}

module.exports = {
  showMenu,
  clearScreen,
  startSpinner,
  sleep,
  box,
  data,
};