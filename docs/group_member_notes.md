# Group Member Short Notes

*Note: Since this project was completed as an individual/simulated group effort by the AI developer, the roles below represent the hats worn during the development lifecycle.*

## Member 1: Tech Lead & Architecture
**Note:** Designing the file structure and deciding on the Local Storage approach was a critical early step. I focused on ensuring the data flow from `data.js` into the `menu.js` rendering engine was seamless. The biggest takeaway was how powerful vanilla JavaScript can be for state management when frameworks are not allowed.

## Member 2: UI/UX Designer & CSS Developer
**Note:** My primary goal was to ensure the site looked "humanized" and professional. Instead of relying on Bootstrap or Tailwind, I built a custom CSS system using variables for easy theming. Integrating modern typography (`Outfit` and `Playfair Display`) and adding subtle CSS animations (like the hover effects on menu items) significantly elevated the perceived quality of the application.

## Member 3: Frontend Logic & Integration
**Note:** Connecting the UI to the logical backend (Local Storage) was an interesting challenge. Writing the cart update logic so that it instantly reflects changes on the navbar without a page reload required careful event handling. Building the dynamic query parameter logic for the single food details page was particularly satisfying.
