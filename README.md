# Claude Guide

Claude Guide is a responsive educational website for comparing **Claude** and **ChatGPT**. It was created as an Applications of ICT student project for Fall 2026 and combines a written feature comparison, beginner tutorial, benefits and risks guide, survey, and survey results.

The project is independent and is not affiliated with Anthropic or OpenAI.

![Claude Guide logo](images/logo.png)

## Project Overview

The website explains:

- The purpose and common uses of Claude
- The differences between Claude and ChatGPT across 13 feature areas
- How to create an account and complete 11 practical tutorial steps
- Benefits, limitations, privacy practices, and security considerations
- Results from a project survey completed by 57 respondents
- Project team members, sources, and project planning information

## Website Pages

| Page                                | Description                                                     |
| ----------------------------------- | --------------------------------------------------------------- |
| [Home](index.html)                  | Project introduction, survey highlights, and site navigation    |
| [Features](features.html)           | Side-by-side comparison of Claude and ChatGPT features          |
| [Tutorial](tutorial.html)           | Step-by-step guide with examples and an interactive quiz        |
| [Benefits and Risks](benefits.html) | Advantages, limitations, security guidance, and plan comparison |
| [Survey](survey.html)               | Embedded Google Form and QR code for participation              |
| [Results](results.html)             | Eight charts and interpretations from 57 survey responses       |
| [About](about.html)                 | Team information, project plan, and research sources            |

## Key Features

- Fully responsive layout for desktop, tablet, and mobile devices
- Light and dark themes with the selected theme saved in browser storage
- Sticky navigation, scroll progress indicator, and back-to-top control
- Animated survey statistics and scroll-reveal effects
- Mobile section selector for long tutorial and comparison pages
- Interactive five-question tutorial quiz
- Mock tutorial feedback form that does not send or store entered data
- Accessible navigation, form labels, image alternatives, and reduced-motion support
- Bootstrap icons, components, and a consistent custom visual system

## Technologies Used

- HTML5
- CSS3
- JavaScript
- [Bootstrap 5.3.3](https://getbootstrap.com/)
- [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/)
- Google Fonts
- Google Forms
- Microsoft Excel

No build system or JavaScript package installation is required.

## Getting Started

### Option 1: Open Directly

Open `index.html` in a modern browser.

### Option 2: Use a Local Server

Using Python:

```powershell
cd C:\Users\Tayab\Downloads\claude-guide-site
python -m http.server 4173
```

Then open:

```text
http://localhost:4173
```

Using Node.js:

```powershell
npx serve .
```

A local server is recommended because it provides consistent relative asset paths and a closer production-like environment.

## Development

Install the formatting tool once:

```powershell
npm install
```

Format the source files:

```powershell
npm run format
```

Check formatting without changing files:

```powershell
npm run format:check
```

Start the local server through the project script:

```powershell
npm run serve
```

## Project Structure

```text
claude-guide-site/
|-- index.html
|-- features.html
|-- tutorial.html
|-- benefits.html
|-- survey.html
|-- results.html
|-- about.html
|-- css/
|   `-- style.css
|-- js/
|   `-- main.js
|-- images/
|   |-- logo.png
|   |-- ictsurvey.png
|   |-- claude_ChatGPT.jpg
|   |-- ai-in-education.jpg
|   `-- results/
|       |-- chart-1.png
|       |-- chart-2.png
|       |-- chart-3.png
|       |-- chart-4.png
|       |-- chart-5.png
|       |-- chart-6.png
|       |-- chart-7.png
|       `-- chart-8.png
`-- README.md
```

## Survey Information

The project survey collected approximately 57 responses from students and other respondents. Response analysis was completed in Microsoft Excel, and the generated charts are displayed on the [Results page](results.html).

The survey embed and QR code link to a Google Form. Form responses are handled by Google according to the form owner's configuration. Submission data is not stored by this static website.

## Development Notes

- `css/style.css` contains the complete design system, responsive rules, theme variables, and animations.
- `js/main.js` controls themes, navigation behavior, reveal effects, counters, the mobile section selector, quiz, and mock feedback form.
- The survey, chart, and tutorial content is maintained directly in the HTML files.
- Product features and plan details can change, so the project links to official sources for the latest information.

## Project Team

- Awais - BSEF26M036
- Anas - BSEF26M046
- Sadaqat - BSEF26M060
- Sohail - BSEF26M061
- Zohaib - BSEF25M058
- Tayyab - BSEF25M059

## Sources

- [Anthropic](https://www.anthropic.com)
- [Claude](https://claude.ai)
- [Claude Documentation](https://docs.claude.com)
- [Google Forms](https://docs.google.com/forms)
- [Microsoft Excel](https://www.microsoft.com/microsoft-365/excel)

## Academic and Usage Notice

This repository is an academic project created for educational purposes. AI feature names, plan limits, prices, model availability, and interface screenshots may change over time.

The content should not be treated as professional privacy, legal, financial, or medical advice. Users should verify important statements against official documentation and independently confirm AI-generated results.
