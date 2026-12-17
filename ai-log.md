# AI Log – Mäkelän Farm Website

## 1. Planning my website

I used ChatGPT and Copilot to help me plan my Mäkelän Farm Shop website. I asked for ideas about which pages I should have and what information to include on each page.

ChatGPT and Copilot helped me organise my ideas and improve my website plan. I also used AI to check my progress after making commits.

## 2. Checking my plan

After writing my first plan, I asked ChatGPT to check if it was correct. It helped me find spelling mistakes and noticed that some page names in my plan did not match the actual pages on my website.

I used this feedback to understand what needed to be corrected.

## 3. Updating my website plan

I made changes to my `plan.md` file to improve my website proposal. I added more details about the website goals, visitors, page content, tone and next steps.

I also included three real farm shop websites as examples for inspiration. I used ChatGPT to help me organise the proposal and check the wording and structure.

After reviewing the suggestions, I updated my plan to make it clearer and more complete. I checked the changes myself to make sure they matched my website project.

## 4. Understanding the E1 assignment

I shared my assignment questions with AI because I wanted to understand what I needed to do next.

It explained the HTML pages, navigation, headings, images and validation. It also explained the GitHub requirements.

This helped me understand the assignment better and plan the next steps.

## 5. Creating this AI log

I asked ChatGPT and Copilot what I should write in my `ai-log.md` file. They explained what information I should include.

I used these suggestions to explain how and where I used AI during my work.

## 6. Working on E3

For E3, I used ChatGPT to understand what I needed to add to my website. I worked on making the Products page more interactive.

I added filtering, searching and sorting so visitors can find products more easily. I also added a message to show how many products are displayed on the page.

On the Contact page, I added a form where visitors can enter their name, email and message. I worked on making sure the form shows error messages when something is missing or incorrect. I also used localStorage to save the submitted details in the browser.

I added a quick links menu that opens and closes using a button.

## 7. Testing my website

After making the changes, I tested the features in my browser.

I tried submitting the contact form without filling it in to check that the error messages appeared. Then I filled it in correctly to check that the message was saved and displayed.

I also tested the quick links menu and checked that it closes when I press the Escape key.

I tested the Contact page using only my keyboard, including Tab, Enter and Escape.

On the Products page, I tested the filters, search and sorting. I also checked that the number of displayed products changed when I used the filters.

## 8. What I learned

I learned more about JavaScript and how it can make a website interactive. I also learned about form validation, saving information in the browser and using buttons and keyboard controls.

ChatGPT helped me when I did not understand something or got stuck. I tested the changes myself and checked that they worked on my website.

## 9. Working on E4

ChatGPT helped me understand the E4 assignment and work with the farm shop API.

The AI was used to implement the product data using the API, displaying customer details and opening hours, as well as handling loading and error messages.

Additionally, I implemented the missing product information, formatting the price in euros, and retrying the request on 429 response from the server.

I tested the product listing, searching, filtering, and sorting in the browser. Additionally, I tested the slow API response and then the product listing after it.

## 10. Working on E5
I used AI to help me with the visual design and planning required for E5. I asked for suggestions on how to create a moodboard that fits the "Mäkelän Farm Shop" brand, focusing on natural colors, clean typography, and a welcoming layout. 

The AI helped me organize my thoughts into the `moodboard.md` file. It also helped me check that my design choices matched the farm's brand identity and the requirements of the assignment. I used this feedback to finalize the look and feel of the website before moving on to the final project.

## 11. Live Task (Customer Reviews)
For the 60-minute live task, I needed to add a customer reviews section to the front page (`index.html`) without breaking my listing page. 

I used AI to help me write the `reviews.js` file. It guided me on using `textContent` instead of `innerHTML` so that special characters like the `&` sign would display exactly as the API sent them, and so that the names would safely show "Anonymous" if left blank. 

The AI also helped me figure out how to use `localStorage` to remember the 4-5 star filter across page reloads, and how to apply that filter correctly after new reviews are fetched from the server. 

Finally, when I got stuck with a Git error during the push (because Windows doesn't allow tags that only differ by uppercase/lowercase, like `E5` and `e5`), the AI guided me on how to run `git pull`, finish the merge, and successfully push my `live` tag to GitHub.

## 12. Working on E6 (TanStack Query, pagination, peer reports)

I used AI to help me refactor the React listing to use TanStack Query (`useInfiniteQuery`) instead of `useEffect` for fetching products.

The AI helped me write the retry logic for 429 responses: read the `Retry-After` header, wait the correct time, and try again. It also helped me with cursor pagination so the app can load all products when the API returns them in smaller pages.

For the three peer reports, I wrote the usability observations myself based on the sites I tested, and AI helped me format them into the required structure (first look, tasks, findings, what went well) for `peer/t9le4pamyz.md`, `peer/pl6pgxwtch.md` and `peer/lwnzjxhtix.md`.

## 13. Final return work

For the final return, I used AI to help write `handover.md` in the format the course asks for: what changed from `plan.md`, what the user tests showed with commit links, and known issues/next steps.

I also used AI to fix build errors when adding `@tanstack/react-query` (lock file mismatch in the GitHub Actions workflow) and to add explicit TypeScript types to `useInfiniteQuery` parameters so `tsc -b` passed.

I checked the live site after each change and confirmed the listing, search, item routes, 404 page and reviews were still working.

## 14. Grade 5 extra: IntersectionObserver

I chose to learn the IntersectionObserver API on my own for the grade 5 extra. I asked AI to help me write a small script (`observer.js`) that watches the `#reviews` section and adds a CSS class when it scrolls into view.

The AI also helped me add the fade-in CSS to the bottom of `style.css` and make sure it works without the API and respects `prefers-reduced-motion`.

I tested that the reviews still show if JavaScript or IntersectionObserver is unavailable.
