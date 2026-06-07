<h1 align="center">virenishere</h1>

<p align="center">
  <b>A modern, interactive CLI business card built with Node.js</b><br/>
  Run it instantly without installing — just type one command.
</p>


--- 

<p align="center">
  <code>npx virenishere</code>
</p>



---

## About

`virenishere` is a terminal-based business card for **Virender Prasad** — a Backend & Full-Stack Engineer based in Delhi, India. Instead of a static landing page, it's an interactive CLI you can launch from anywhere with `npx`. No install, no setup, no config — just run it.

Built with `chalk`, `boxen`, and `inquirer`. All user-facing content lives in a single `data.json`, so future updates need only a one-line edit.

## Features

- **Interactive menu** with arrow-key navigation
- **About Me** — quick professional summary
- **Skills** — organized by category (Languages, Backend, Databases, AI/LLMs, DevOps, etc.)
- **Experience** — full work history with roles, companies, and impact
- **Portfolio & Socials** — featured projects with links + ways to connect
- **Education** — academic background
- **Smooth UX** — animated loading spinners, clean spacing, colored sections
- **Cross-platform** — works on Windows, macOS, and Linux terminals (no emoji dependencies)
- **Data-driven** — everything user-facing lives in `data.json`

## Quick start

The fastest way to view the card:

```bash
npx virenishere
```

That's it. `npx` downloads, runs, and cleans up automatically — no permanent install.

## Demo

Once running, you'll see:

```
   ╔══════════════════════════════════════════════════╗
   ║                                                  ║
   ║   [ ** ]  Welcome to my CLI Command  [ ** ]      ║
   ║                                                  ║
   ║   Virender Prasad                                ║
   ║   Backend & Full-Stack Engineer                  ║
   ║   Building production-grade systems              ║
   ║                                                  ║
   ║   ----------------------------------------       ║
   ║                                                  ║
   ║   Card:  npx virenishere                         ║
   ║                                                  ║
   ╚══════════════════════════════════════════════════╝

   ? What would you like to know?
   ❯   About Me
       Skills
       Experience
       Portfolio & Socials
       Education
       Exit
```

Use the **arrow keys** to navigate, **Enter** to select, and **Press Enter** to return to the menu after any section.

## Tech stack

| Library                                              | Version  | Purpose                                |
| ---------------------------------------------------- | -------- | -------------------------------------- |
| [chalk](https://github.com/chalk/chalk)              | `^4.1.2` | Terminal text styling and colors       |
| [boxen](https://github.com/sindresorhus/boxen)       | `^5.1.2` | Boxed UI sections                      |
| [inquirer](https://github.com/SBoudrias/Inquirer.js) | `^8.2.6` | Interactive prompts and arrow-key menu |
| Node.js                                              | `>=14`   | Runtime                                |

> **Why pinned versions?** Chalk v5+ and Boxen v6+ are ESM-only. Inquirer v9+ is ESM-only too. This CLI uses CommonJS (`require()`) for maximum compatibility and easier debugging — so v4/v5/v8 are intentional.

## Project structure

```
virenishere/
├── card.js           # Entry point — shebang, welcome card, menu launch
├── data.json         # All editable content (the only file you ever update)
├── package.json      # Package config with bin entry for npx
├── README.md         # You're reading it
├── LICENSE           # MIT
└── utils/
    └── menu.js       # Menu loop, section renderers, helpers
```

## Local development

Clone and run locally:

```bash
git clone https://github.com/Virenishere/virenishere.git
cd virenishere
npm install
node card.js
```

To test it as a global command on your machine:

```bash
npm link
virenishere
```

To unlink when you're done:

```bash
npm unlink -g virenishere
```

## Make your own version

Everything user-facing lives in `data.json`. Fork the repo and edit just that file — no code changes needed.

```json
{
  "name": "Your Name",
  "title": "Your Role",
  "tagline": "Short tagline",
  "about": "Longer professional summary...",
  "skills": {
    "Languages": ["JavaScript", "Python"],
    "Frontend": ["React", "Next.js"]
  },
  "experience": [
    {
      "role": "Job Title",
      "company": "Company Name",
      "duration": "Year - Year",
      "description": "What you did and the impact."
    }
  ],
  "portfolio": [
    {
      "name": "Project Name",
      "description": "What it does",
      "link": "https://github.com/you/project"
    }
  ],
  "social": {
    "GitHub": "https://github.com/you",
    "LinkedIn": "https://linkedin.com/in/you",
    "Email": "you@example.com"
  },
  "education": {
    "degree": "Degree",
    "institution": "School",
    "duration": "Year - Year"
  }
}
```

`card.js` and `utils/menu.js` read from `data.json` dynamically — categories, list items, social links all render automatically based on what you put in.

## Publishing your version to npm

1. **Pick a unique name** in `package.json`:
   ```json
   "name": "yourhandle"
   ```

2. **Check availability:**
   ```bash
   npm search yourhandle
   ```

3. **Log in and publish:**
   ```bash
   npm login
   npm publish
   ```

4. **Test it from anywhere:**
   ```bash
   npx yourhandle
   ```

### Updating after publishing

When you change `data.json` (or any code), bump the version and republish:

```bash
npm version patch    # 1.0.0 -> 1.0.1  (small fixes)
npm version minor    # 1.0.0 -> 1.1.0  (new features)
npm version major    # 1.0.0 -> 2.0.0  (breaking changes)
npm publish
```

## Troubleshooting

<details>
<summary><b>"chalk.white is not a function"</b></summary>

You installed chalk v5 (ESM-only). Downgrade:
```bash
npm uninstall chalk
npm install chalk@4.1.2
```
</details>

<details>
<summary><b>Emojis showing as boxes or question marks</b></summary>

Some older Windows terminals don't support emoji. This project ships without emojis by design and uses ASCII-safe labels like `[ ABOUT ]` and `>` instead. If you forked an older version, make sure you're on the latest.
</details>

<details>
<summary><b>Box borders look broken on Windows CMD</b></summary>

Run this once to switch CMD to UTF-8 mode:
```bash
chcp 65001
```
Or use **Windows Terminal** / **PowerShell 7** — both handle it natively.
</details>

<details>
<summary><b>"undefined" showing in the goodbye screen</b></summary>

Your `data.json` is missing one of the hardcoded social keys. The latest version of `menu.js` iterates all keys dynamically — make sure you're on it.
</details>

## Roadmap

- [ ] ASCII art logo on the welcome screen
- [ ] "Open link in browser" action via inquirer prompts
- [ ] "Send me an email" interactive prompt
- [ ] Theme picker (multiple color schemes)
- [ ] `--no-clear` flag for piping into other tools

## Contributing

Suggestions welcome! Open an issue or PR at [github.com/Virenishere/npx-virenishere](https://github.com/Virenishere/npx-virenishere).

## Connect with me

<table>
  <tr>
    <td><b>GitHub</b></td>
    <td><a href="https://github.com/Virenishere">github.com/Virenishere</a></td>
  </tr>
  <tr>
    <td><b>LinkedIn</b></td>
    <td><a href="https://linkedin.com/in/virenderprasad">linkedin.com/in/virenderprasad</a></td>
  </tr>
  <tr>
    <td><b>Email</b></td>
    <td><a href="mailto:virender288@gmail.com">virender288@gmail.com</a></td>
  </tr>
  <tr>
    <td><b>Location</b></td>
    <td>Delhi, India</td>
  </tr>
</table>


---

<p align="center">
  Built with <code>chalk</code>, <code>boxen</code>, and <code>inquirer</code><br/>
  <sub>If you found this useful, give it a ⭐ on GitHub!</sub>
</p># npx-virenishere
