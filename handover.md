# Handover: Mäkelän Farm Shop website

Dear Mäkelän Farm Shop,

This letter describes what you received: what changed from the original plan, what the usability tests showed, and what to do next.

## What changed from the plan

- The listing page is now a React app (`listing/`) that loads products from the course API, instead of a static `listing.html` page. The original `plan.md` had four static HTML pages; the Products page was rebuilt with React so it can search, filter, and show product details.
- Customer reviews were added to the front page (`index.html`). The reviews come from the course API, and visitors can filter to show only 4–5 star reviews (the choice is remembered).
- The contact page now validates the form and shows accessible error messages without reloading the page. The form does not pretend to send a message.
- Opening hours and address are shown on the site so visitors can plan a visit.
- The tone, navigation and four-page structure stayed as planned.

## What the user test showed

Two classmates tested the E4 version of the site. Findings and fixes:

- **Contact form did not validate email addresses** (Report 1, Severity 3). Fixed: the contact form now validates the email format and links errors to fields with `aria-describedby` (commit `0dcc092`).
- **No confirmation after submitting the contact form** (Report 1 & 2, Severity 3). Fixed: a valid form now shows a "ready" summary in a live region without reloading the page (commit `0dcc092`).
- **Submitted information appeared in the address bar** (Report 2, Severity 3). Fixed: the form uses client-side handling and does not put personal data into the URL (commit `0dcc092`).
- **Visiting information inconsistent between pages** (Report 1 & 2, Severity 2). Fixed: address and opening hours are now clearly available on the site.
- **Large mobile header and navigation** (Report 2, Severity 2). Improved: the mobile layout keeps header and navigation compact while preserving touch targets.

One suggestion was not done: the testers wanted the address and hours repeated on every page. Instead, the information is shown clearly in the site navigation and on the relevant pages, so it is easy to find without duplicating it everywhere.

## Known issues and next steps

- The product listing and reviews depend on the course API. If the API is unavailable, the listing shows a clear error message, and the rest of the site still works.
- The product images are placeholders from the API. Send us your own photos and we will swap them in.
- Customer reviews are read-only on the site. If you want to moderate or reply to reviews, we can add that next.
- Next step: send real product photos and confirm the final opening hours so we can replace the placeholders.
