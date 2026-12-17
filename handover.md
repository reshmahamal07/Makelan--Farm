# Handover — Mäkelän Farm Shop

This file summarizes the usability findings from the two peer test reports on the E4 version of the site, and what was fixed in the final version.

## Findings from Peer Report 1

1. **Contact form does not validate email addresses** (Severity 3)
   - Fixed: the contact form now validates the email format and shows an error message linked to the field with `aria-describedby`.
2. **No confirmation after submitting the contact form** (Severity 3)
   - Fixed: the form now gives a "ready" summary in a live region without reloading the page. The form does not pretend to send a message.
3. **Visiting information is inconsistent between pages** (Severity 2)
   - Fixed: the address and opening hours are clearly available on the site (products/listing and about pages).

## Findings from Peer Report 2

1. **No clear form submission feedback** (Severity 3)
   - Fixed: the form now shows an explicit status message in a live region after a valid submission.
2. **Submitted information appears in the address bar** (Severity 3)
   - Fixed: the form uses client-side handling and does not put personal data into the URL.
3. **Practical information is split between vague and specific sections** (Severity 2)
   - Fixed: exact address and opening hours are shown directly, not only in vague advice.
4. **Large mobile header and navigation** (Severity 2)
   - Improved: the mobile layout keeps the header and navigation compact while preserving usable touch targets.
