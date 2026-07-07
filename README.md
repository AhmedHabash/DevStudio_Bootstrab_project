# DevStudio – Bootstrap 5 Landing Page

A responsive landing page for a fictional web development agency called **DevStudio**, built with **Bootstrap 5**, custom CSS, and vanilla JavaScript as part of the NTI Bootstrap template project.

## 🌐 Live Sections

- **Navbar** – Responsive navigation bar with a collapsible menu, brand logo, and a login button that opens a custom alert-based login form.
- **Hero (Landing) Section** – Full-screen background image with a headline, subtext, and call-to-action button.
- **Services Section** – Three service cards (Web Development, UI/UX Design, Digital Marketing) each with an icon, description, and "Learn More" button.
- **About Us Section** – Image + text layout describing the company.
- **Stats Section** – Four icon-based counters (Happy Clients, Projects Completed, Awards Won, Positive Reviews).
- **Contact Section** – Contact form (name, email, message) with client-side validation, plus contact info (address, email, phone).
- **Footer** – Social media icons with hover animation and copyright text.

## 🛠️ Tech Stack

- **HTML5**
- **CSS3** (custom styles in `main.css`)
- **Bootstrap 5.2.3** (via CDN)
- **Font Awesome** (via Kit CDN) for icons
- **Vanilla JavaScript** (`master.js`) for:
  - Toggling a login form inside the navbar (`#alert-container`)
  - Basic client-side validation for the login form (username ≥ 3 chars, password not empty)
  - Basic client-side validation for the contact form (name ≥ 4 chars, message ≥ 10 chars)

## 📁 Project Structure

```
BootStrab/
├── index.html
├── main.css
├── master.js
├── test.html          # form submission target
└── images/
    ├── GettyImages-928738926.webp   (hero background)
    └── beautiful-classic-downtown-buildings-at-dusk-cutout-with-streetlights-original-png.webp (about image)
```

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/AhmedHabash/DevStudio_Bootstrab_project.git
   ```
2. Open `index.html` directly in your browser, or serve it with a live server extension (e.g., VS Code "Live Server").
3. Make sure the `images/` folder is present alongside `index.html` so background/about images load correctly.

## ⚠️ Known Issues / TODO

- [ ] Fix typo in class name `rounded-bill` → should be `rounded-pill` (About section button).
- [ ] Fix typo `rounded=bill` → should be `rounded-pill` (contact form submit button).
- [ ] Fix CSS selector bug: `.footer .social-icons svg.face ,svg.fa-linkedin , svg.fa-twitter` — the comma-separated selectors after the first aren't scoped inside `.footer .social-icons`, so they apply globally. Should be:
  ```css
  .footer .social-icons svg.face,
  .footer .social-icons svg.fa-linkedin,
  .footer .social-icons svg.fa-twitter {
    ...
  }
  ```
- [ ] Fix typo `d-fler` → should be `d-flex` (social section wrapper div).
- [ ] Replace placeholder Lorem Ipsum text in the About section.
- [ ] `master.js` login form has no `action` handling beyond redirecting to `test.html` — consider wiring it to a real auth endpoint.
- [ ] Contact form validation only checks name and message length; email format isn't validated on the client side.
- [ ] Minor spelling issues in HTML content (e.g., "Deram" → "Dream", "develobares" → "developers", "Bootstrab" → "Bootstrap", "responsive" typos, "toutch" → "touch").

## 📄 License

This project was built for educational purposes as part of the NTI Full Stack Web Development scholarship.
