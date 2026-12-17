// GRADE5: IntersectionObserver demo
// Fades the Customer Reviews section in when it scrolls into view.

document.addEventListener("DOMContentLoaded", () => {
  const reviewsSection = document.getElementById("reviews");

  if (!reviewsSection) return;

  // If the browser doesn't support IntersectionObserver, just show the section
  if (!("IntersectionObserver" in window)) {
    reviewsSection.classList.add("reviews-visible");
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reviews-visible");
          obs.unobserve(entry.target); // only animate once
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(reviewsSection);
});
