# OIBSIP Task 3 — Temperature Converter Website (ThermoCraft)

An immersive, high-precision, and mathematically verified temperature converter built to convert thermal values seamlessly between **Celsius**, **Fahrenheit**, and **Kelvin** with real-time feedback and defensive input validation.

This project was developed as part of the **Oasis Infobyte Web Development & Designing Internship** under Level 1, Task 3.


## Project Structure

OIBSIP/WebDev-L1-TemperatureConverter/
│
├── index.html       # Primary HTML5 structure (Input forms, selector toggles, outputs)
├── style.css        # Clinical cosmic-midnight stylesheet, warning states, and card design
├── script.js        # Core JS math, validation engines, and layout triggers
└── README.md        # This project documentation


## Features Implemented (Systematic Checklist)

- [x] **Numeric Input Field**:
  - Implements real-time inputs for temperature value in a modern centered text field.
- [x] **Strict Non-Numeric Validation**:
  - Integrates continuous keystroke analysis. Rejects alphabets, symbols, or space character inputs with a clean, descriptive banner alert.
- [x] **Input Unit Selector (Radio-Grid Toggle)**:
  - Supports styled radio toggles allowing the user to select their input unit: **Celsius (°C)**, **Fahrenheit (°F)**, or **Kelvin (K)**.
- [x] **Auto-Conversion Grid (Simultaneous Output)**:
  - Dynamically updates the other scales instantly upon any typing activity. Celsius, Fahrenheit, and Kelvin results are always shown simultaneously with clear unit labels.
- [x] **Explicit Convert Trigger Button**:
  - Includes a bold, highly visible **"Convert Temperature Now"** call-to-action button. Clicking it computes precise results immediately and flashes the display cards.
- [x] **Defensive Absolute Zero Safeguards**:
  - Protects scientific limits. Refuses to compute values and triggers an active error notification if temperatures breach the lower boundary of physical reality:
    - **Celsius**: < -273.15°C
    - **Fahrenheit**: < -459.67°F
    - **Kelvin**: < 0 K
- [x] **Consistent Medical Slate Branding**:
  - Designed in a high-contrast clinical dark theme with sky-blue branding, bold typography, and clear visual layout groupings.
- [x] **Fully Responsive Card Layout**:
  - Standardizes the page structure into a centered, balanced vertical card designed with CSS Grid and Flexbox that behaves flawlessly on mobile screens and wide desktops.

##  How to Run Locally

1. Open this directory.
2. Open `index.html` in any modern web browser.
3. Input any positive or negative value, and witness immediate reciprocal conversion across all three modules.