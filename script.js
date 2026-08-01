/*
  Hero typing animation.
  Cycles through a list of phrases: types each one out character by
  character, pauses, deletes it, then moves to the next phrase — looping
  forever.
*/

const phrases = [
  "Welcome to my website.",
  "Welcome to my portfolio.",
  "I'm a Frontend Developer.",
  "I build accessible websites.",
  "I love creating clean interfaces.",
  "I'm a curious Frontend Engineer.",
];

const TYPE_SPEED = 65; // ms per character while typing
const DELETE_SPEED = 35; // ms per character while deleting
const PAUSE_AFTER_TYPING = 1800; // ms to hold the finished phrase

const typedEl = document.getElementById("typedText");
const cursorEl = document.getElementById("typedCursor");

let phraseIndex = 0;
let charIndex = 0;

// Small random variance on typing speed so it doesn't feel robotic —
// real typing is never perfectly even.
function withJitter(baseSpeed) {
  const jitter = Math.random() * 15 - 7; // -7ms to +8ms
  return Math.max(20, baseSpeed + jitter);
}

function typeNextChar() {
  const currentPhrase = phrases[phraseIndex];

  if (charIndex <= currentPhrase.length) {
    typedEl.textContent = currentPhrase.slice(0, charIndex);
    charIndex++;
    setTimeout(typeNextChar, withJitter(TYPE_SPEED));
  } else {
    // Finished typing this phrase — blink the cursor, then start deleting.
    cursorEl.classList.add("blinking");
    setTimeout(() => {
      cursorEl.classList.remove("blinking");
      deleteChar();
    }, PAUSE_AFTER_TYPING);
  }
}

function deleteChar() {
  const currentPhrase = phrases[phraseIndex];

  if (charIndex >= 0) {
    typedEl.textContent = currentPhrase.slice(0, charIndex);
    charIndex--;
    setTimeout(deleteChar, DELETE_SPEED);
  } else {
    // Finished deleting — move to the next phrase (looping back to 0
    // after the last one) and start typing again.
    phraseIndex = (phraseIndex + 1) % phrases.length;
    charIndex = 0;
    setTimeout(typeNextChar, TYPE_SPEED);
  }
}

function startTypingAnimation() {
  typedEl.textContent = "";
  typeNextChar();
}

// Respect users who've asked their OS/browser for reduced motion:
// show the final phrase as static text instead of animating forever.
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (prefersReducedMotion) {
  typedEl.textContent = phrases[phrases.length - 1];
  cursorEl.style.display = "none";
} else {
  startTypingAnimation();
}

/*
  Mobile menu toggle.
  Opens/closes the dropdown panel, keeps the hamburger button's
  accessibility state (aria-expanded, aria-label) in sync, and closes
  the menu automatically whenever a link inside it is clicked
*/

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

function openMobileMenu() {
  mobileMenu.classList.add("is-open");
  menuToggle.classList.add("is-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close menu");
}

function closeMobileMenu() {
  mobileMenu.classList.remove("is-open");
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.contains("is-open");
  if (isOpen) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

// Close the menu whenever any link inside it is clicked — the browser's
// own anchor-jump + the html { scroll-behavior: smooth } rule already
// set earlier in style.css handle the actual scrolling; this just makes
// sure the panel doesn't stay open covering the section you jumped to.
const mobileMenuLinks = mobileMenu.querySelectorAll("a");
mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Safety net: if the window is resized (or a phone is rotated) past the
// desktop breakpoint while the menu happens to be open, close it — so it
// can't get stuck open behind the now-visible desktop nav.
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768 && mobileMenu.classList.contains("is-open")) {
    closeMobileMenu();
  }
});
