# JS Practical Assignment — First-Year Companion

##  Overview
This project is an interactive **First-Year Student Companion App**.  
It introduces JavaScript concepts such as DOM manipulation, prompts, console logging, and event handling.


##  Project Structure

- **public/**
  - `index.html` — Main UI with greeting, estimator, buttons  
  - `styles.css` — Styling for the page  
  - `script.js` — JavaScript logic  
- **Dockerfile** — Docker configuration  
- **README.md** — Documentation  


##  Running Locally
1. Open `public/index.html` in a browser.  
   OR  
2. Run inside Docker:

```sh
docker build -t usiu-companion .
docker run -d -p 8081:80 --name js-site usiu-companion
Open  http://localhost:8081

Features
Prompts for student’s name and displays greeting.

Weekly cost estimator (commuting + snacks).

Theme toggle (light/night mode).

Reset button for summary.

Animated, styled interface with CSS3.
