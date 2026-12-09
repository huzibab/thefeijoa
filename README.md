# The Feijoa — Frontend Website

A modern, editorial, fully responsive frontend website for **The Feijoa** (*Creativity Without Boundaries.*), a full-service creative digital agency.

## Project Structure

```text
/the-feijoa
├── index.html       # Complete single-page semantic HTML5 landing page
├── style.css        # Custom editorial design system & responsive layouts
├── script.js        # Interactions, scroll spy, form validation & modals
├── feijoa-mark.svg  # Abstract 5-part radial brand symbol
├── favicon.svg      # Browser tab icon
└── README.md        # Documentation & Phase 2 backend integration guide
```

## Visual Design System

| Token | Hex | Role |
|---|---|---|
| Deep Botanical Green | `#18332D` | Primary brand canvas & cards |
| Dark Forest Green | `#10251F` | Hero, dark sections & footer |
| Fresh Lime | `#C8E69B` | Primary CTAs, accents & geometric highlights |
| Warm Off-White | `#F5F3EA` | Editorial light sections & high contrast |
| Muted Sage | `#A7B99C` | Secondary labels & subtle structural lines |
| Charcoal | `#202520` | Body ink on light surfaces |

Typography pairs **Manrope / Plus Jakarta Sans** for oversized editorial headings with **DM Sans** for readable body copy.

## Phase 1 Scope (Frontend Only)

- All 9 sections implemented: Navigation, Hero, About, Services (5 asymmetrical/interactive categories), Why Choose Us (6 pillars), Process (interactive 5-step timeline), Call to Action, Contact Inquiry Form, and Footer with accessible legal modals.
- Client-side validation and frontend confirmation state prevent real network requests during this phase.
- Placeholder contact information and social links are marked for easy replacement before launch.

## Phase 2 Backend Integration Notes (PHP Ready)

The inquiry form in `index.html` (`#project-inquiry-form`) already uses standard field `name` attributes (`full_name`, `company_name`, `email`, `phone`, `website`, `services[]`, `budget`, `timeline`, `project_details`) and includes `data-backend-ready="contact.php"`.

To connect a PHP handler later:
1. Create `contact.php` to validate, sanitize, and dispatch submissions.
2. Update the `submit` handler in `script.js` to send `new FormData(inquiryForm)` to `contact.php` via `fetch()` before displaying `#form-success-panel`.
3. Replace placeholder contact details (`hello@thefeijoa.example`, `+1 (000) 000-0000`, address, social URLs, and legal modal text) in `index.html`.
