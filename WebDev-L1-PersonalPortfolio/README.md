# OIBSIP Task 2 — Personal Portfolio (Marya Tadesse)

An elegant, high-contrast creative web developer personal portfolio built specifically for **Marya Tadesse**, showcasing her credentials, technical skillset, educational timeline, and internship project deliverables.

This project was developed as part of the **Oasis Infobyte Web Development & Designing Internship** under Level 1, Task 2.



##  Project Structure

```
OIBSIP/WebDev-L1-PersonalPortfolio/
│
├── index.html       # Primary HTML5 structure (Profile, About, Skills, Projects, Contact)
├── style.css        # Custom CSS3 theme, styling variables, skills progress bars, and grids
├── script.js        # Interactive JS (smooth scrolling, active section tracking, sticky header)
├── assets/          # Directory for a professional avatar/photo
└── README.md        # This project documentation
```


##  Features Implemented (Systematic Checklist)

- [x] **Profile & Hero Section**:
  - Highlights full name (**Marya Tadesse**), role title (**Website Developer**), and academic status pill.
  - Contains a beautiful reactive abstract vector SVG avatar placeholder representing her core stack.
- [x] **About Me Section**:
  - Integrates direct quotes from her CV summarizing her core experience.
  - Showcases an education timeline block for **Saint Mary's University** (Bachelor of Computer Science, 2026-2029).
  - Showcases a detailed work experience timeline outlining her role as a Website Developer (Oct 2025 - Current).
- [x] **Skills Grid (Technical Toolbox)**:
  - A beautiful card grid containing custom indicators and progress meters for her technical and interpersonal skills:
    - Web Development Projects
    - Databases
    - React.js & Flutter
    - Conflict Mediation (crucial soft skill featured in her CV!)
- [x] **Oasis Internship Projects Section**:
  - Contains responsive visual cards displaying active task deliverables (La Bella Lasagna Landing Page & ThermoCraft Temperature Converter).
  - Features quick action links for **Live Preview** and **GitHub Repo placeholders** as required by the Oasis submission.
- [x] **Comprehensive Contact Section**:
  - Outlines core contact details: Phone (**0945222174**), Email (**m20015794@gmail.com**), and location (**Addis Ababa, Ethiopia**).
  - Includes a fully styled message form with placeholders, active states, and click alerts.
- [x] **Smooth Scroll Navigation & Interactive Header**:
  - Custom JavaScript that locks the navigation bar with high-impact backing blur upon scrolling, dynamically highlights the current section link, and performs smooth scrolling when navigating.
- [x] **Consistent Branding & Palette**:
  - Formulated on a sleek midnight dark theme with rich violet (`#8b5cf6`) and cyan (`#06b6d4`) neon gradient highlights.
- [x] **Fully Responsive Layout**:
  - Uses fluid percentage paddings, CSS Grids, and media queries to support desktop screens, tablets, and phones alike.



##  Custom Image Customization

To add your own professional profile photo or avatar:
1. Save your image as `profile.png` inside the `assets/` folder in this directory.
2. Inside `index.html`, find the `<div class="avatar-placeholder">` tag.
3. Replace the SVG block with an `<img>` tag:
   ```html
   <img src="assets/profile.png" alt="Marya Tadesse" style="width: 100%; height: 100%; object-fit: cover;">
   ```



##  How to Run Locally

1. Open this directory.
2. Double-click or open `index.html` in your favorite browser.
3. Scroll through the sections or click the navigation links to see the custom JavaScript interaction.