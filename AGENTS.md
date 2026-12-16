## Project rules
- Company name, contact numbers, email and social links live only in `src/lib/site-config.ts`; build every WhatsApp/mail link with its helpers. Why: the owner updates details in one place.
- Section copy, services, portfolio items and image imports live in `src/lib/site-content.ts`; components in `src/components/site/` only render them. Why: placeholder pictures and text are swapped without touching layout.
- The home page is one scrolling page with `#section` anchors; service details and the portfolio lightbox are dialogs, not routes. Why: the brief asks for in-page scrolling navigation.
- Dark sections use the `ink*` tokens and the accent is `gold` / `gold-deep` (deep for text on light). Why: keeps the charcoal, off-white and gold palette consistent.
- A separate PHP + Bootstrap 5 copy of the site is delivered as a zip in Files, not kept in this repo; content changes here must be mirrored there on request. Why: the preview cannot run PHP.
