/* The Inner Reflection — Interactivity */

document.addEventListener("DOMContentLoaded", () => {
  // Sticky nav shadow
  const nav = document.querySelector(".nav");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });

  // Mobile menu
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (toggle) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => links.classList.remove("open"));
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__links a[href^='#']");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  // Accordion for Documentary
  document.querySelectorAll(".accordion__header").forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const body = item.querySelector(".accordion__body");
      const isOpen = item.classList.contains("open");

      // Close all
      document.querySelectorAll(".accordion__item").forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".accordion__body").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  // Form handling
  const form = document.getElementById("commission-form");
  const success = document.getElementById("form-success");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Collect values
      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const phone = form.querySelector("#phone").value.trim();

      const photo = form.querySelector("#photography").value;
      const documentary = form.querySelector("#documentary").checked;
      const book = form.querySelector("#book").checked;
      const framed = form.querySelector("#framed").checked;
      const album = form.querySelector("#album").checked;

      const reels = [];
      form.querySelectorAll("input[name='reels']:checked").forEach((cb) => {
        reels.push(cb.value);
      });

      const privacy = form.querySelector("#privacy").value;
      const campaign = form.querySelector("#campaign").value.trim();
      const locations = form.querySelector("#locations").value.trim();
      const notes = form.querySelector("#notes").value.trim();
      const avoid = form.querySelector("#avoid").value.trim();

      // Build mailto body
      let body = `New Commission Enquiry from The Inner Reflection website%0D%0A%0D%0A`;
      body += `Name: ${name}%0D%0A`;
      body += `Email: ${email}%0D%0A`;
      body += `Phone: ${phone}%0D%0A%0D%0A`;
      body += `Photography session: ${photo}%0D%0A`;
      body += `Documentary: ${documentary ? "Yes" : "No"}%0D%0A`;
      body += `Reels selected: ${reels.length ? reels.join(", ") : "None"}%0D%0A`;
      body += `Coffee-table book: ${book ? "Yes" : "No"}%0D%0A`;
      body += `Framed photographs: ${framed ? "Yes" : "No"}%0D%0A`;
      body += `Bound album: ${album ? "Yes" : "No"}%0D%0A`;
      body += `Privacy preference: ${privacy}%0D%0A`;
      if (campaign) body += `Campaign idea: ${campaign}%0D%0A`;
      if (locations) body += `Locations / dates: ${locations}%0D%0A`;
      if (notes) body += `Particular moments: ${notes}%0D%0A`;
      if (avoid) body += `Prefer not to include: ${avoid}%0D%0A`;

      // Open mailto (client still needs to press Send)
      const subject = encodeURIComponent(`Commission Enquiry — ${name}`);
      window.location.href = `mailto:hello@theinnerreflection.com?subject=${subject}&body=${body}`;

      // Show confirmation
      success.classList.add("show");
      form.reset();
      setTimeout(() => success.classList.remove("show"), 8000);
    });
  }
});
