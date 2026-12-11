import * as LucideIcons from "lucide";
import { createIcons } from "lucide";

const Facebook = [
  [
    "path",
    {
      d: "M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.5Z",
    },
  ],
];

const Instagram = [
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "5" }],
  ["circle", { cx: "12", cy: "12", r: "4" }],
  ["circle", { cx: "17.5", cy: "6.5", r: "0.5", fill: "currentColor" }],
];

const Linkedin = [
  [
    "path",
    {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z",
    },
  ],
  ["rect", { x: "2", y: "9", width: "4", height: "12" }],
  ["circle", { cx: "4", cy: "4", r: "2" }],
];

const Twitter = [
  [
    "path",
    {
      d: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20Z",
    },
  ],
];

async function loadHeader() {
  const response = await fetch("/components/header.html");

  if (!response.ok) {
    throw new Error("Header loading failed");
  }

  const headerHTML = await response.text();

  document.querySelector("#header").innerHTML = headerHTML;

  createIcons({
    icons: {
      ...LucideIcons,
      Facebook,
      Instagram,
      Linkedin,
      Twitter,
    },
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await loadHeader();

    const menuBtn = document.querySelector("#menuBar");
    const closeBtn = document.querySelector("#closeBtn");
    const navigation = document.querySelector("#navigation");
    const offcanvas = document.querySelector("#offcanvas");

    function openMenu() {
      navigation.classList.remove("hidden");
      offcanvas.classList.remove("hidden");

      menuBtn.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      navigation.classList.add("hidden");
      offcanvas.classList.add("hidden");

      menuBtn.setAttribute("aria-expanded", "false");
    }

    // Open menu
    menuBtn.addEventListener("click", openMenu);

    // Close button
    closeBtn.addEventListener("click", closeMenu);

    // Close on overlay click
    offcanvas.addEventListener("click", closeMenu);

    // Close on Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  } catch (error) {
    console.error(error);
  }
});
