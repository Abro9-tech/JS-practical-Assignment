# JS Practical Assignment — First-Year Companion

## 📖 Overview
This project is an interactive **First-Year Student Companion App**.  
It introduces JavaScript concepts such as DOM manipulation, prompts, console logging, and event handling.

## 🗂️ Project Structure
usiu-first-year-companion/
│
├── public/
│ ├── index.html # Main UI with greeting, estimator, buttons
│ ├── script.js # JavaScript logic
│ └── styles.css # Styling
└── Dockerfile # Docker configuration

markdown
Copy code

## 🚀 Running Locally
1. Open `public/index.html` in a browser.  
   OR  
2. Run inside Docker:

```sh
docker build -t usiu-companion .
docker run -d -p 8081:80 --name js-site usiu-companion
Open 👉 http://localhost:8081

Features
Prompts for student’s name and displays greeting.

Weekly cost estimator (commuting + snacks).

Theme toggle (light/night mode).

Reset button for summary.

Animated, styled interface with CSS3.