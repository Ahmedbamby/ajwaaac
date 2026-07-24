"use strict";

const CONTACT_EVENTS = {
  whatsapp: {
    content_name: "whatsapp_contact",
    content_category: "lead"
  },
  phone: {
    content_name: "direct_phone_call",
    content_category: "lead"
  }
};

function trackContactClick(type) {
  if (window.ttq) {
    window.ttq.track("ClickButton", CONTACT_EVENTS[type]);
  }
}

document.addEventListener("click", (event) => {
  const whatsappButton = event.target.closest(".whatsapp-button");
  const phoneButton = event.target.closest(".phone-button");

  if (whatsappButton) {
    trackContactClick("whatsapp");
  } else if (phoneButton) {
    trackContactClick("phone");
  }
});

const yearNode = document.querySelector("#current-year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
