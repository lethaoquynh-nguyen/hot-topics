const container = document.getElementById("content");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

const masthead = document.getElementById("page-masthead");
const mastheadEyebrow = document.getElementById("masthead-eyebrow");
const mastheadTitle = document.getElementById("masthead-title");
const mastheadTagline = document.getElementById("masthead-tagline");
const mastheadButton = document.getElementById("masthead-button");

let url = "partials/home.html";

const mastheadContentMap = {
  "partials/home.html": {
    mastheadClass: "masthead-home",
    eyebrow: "NovaLab Future Systems",
    title: "Imagining technology with human clarity.",
    tagline: "NovaLab explores future mobility, intelligent products, and speculative systems through clean concepts shaped for tomorrow.",
    buttonText: "Explore Projects",
    buttonHref: "partials/portfolio.html"
  },
  "partials/portfolio.html": {
    mastheadClass: "masthead-portfolio",
    eyebrow: "Selected Concepts",
    title: "A portfolio of future-facing systems.",
    tagline: "Explore NovaLab’s conceptual work across mobility, urban intelligence, adaptive interfaces, and connected care.",
    buttonText: "Contact Us",
    buttonHref: "partials/contact.html"
  },
  "partials/contact.html": {
    mastheadClass: "masthead-contact",
    eyebrow: "Start a Conversation",
    title: "Let’s talk about what comes next.",
    tagline: "Reach out to discuss collaborations, future concepts, and design-led product directions.",
    buttonText: "View Portfolio",
    buttonHref: "partials/portfolio.html"
  },
  "partials/project-detail.html": {
    mastheadClass: "masthead-project-detail",
    eyebrow: "Project Detail",
    title: "NovaDrive",
    tagline: "A future mobility concept shaped around intelligent systems, calm interaction, and urban adaptability.",
    buttonText: "Back to Portfolio",
    buttonHref: "partials/portfolio.html"
  },
  "partials/article-detail.html": {
    mastheadClass: "masthead-article-detail",
    eyebrow: "Future Insights",
    title: "The Value of Money",
    tagline: "A closer look at how digital systems, automation, and trust may reshape the meaning of money.",
    buttonText: "Back to Home",
    buttonHref: "partials/home.html"
  }
};

const updateMasthead = (currentUrl) => {
  const config = mastheadContentMap[currentUrl] || mastheadContentMap["partials/home.html"];

  masthead.classList.remove("masthead-home", "masthead-portfolio", "masthead-contact", "masthead-project-detail", "masthead-article-detail");
  masthead.classList.add(config.mastheadClass);

  mastheadEyebrow.textContent = config.eyebrow;
  mastheadTitle.textContent = config.title;
  mastheadTagline.textContent = config.tagline;
  mastheadButton.textContent = config.buttonText;
  mastheadButton.setAttribute("href", config.buttonHref);
};

const updateActiveLink = (currentUrl) => {
  const navLinks = document.querySelectorAll(".main-nav .nav-link");

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentUrl) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
};

const closeMobileMenu = () => {
  if (mainNav) {
    mainNav.classList.remove("nav-open");
  }

  if (menuToggle) {
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
};

const loadContent = (urlFeed) => {
  fetch(urlFeed)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Content could not be loaded.");
      }
      return response.text();
    })
    .then((data) => {
      container.innerHTML = data;
      updateActiveLink(urlFeed);
      updateMasthead(urlFeed);
      closeMobileMenu();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    })
    .catch((error) => {
      container.innerHTML = `
        <section class="section-block">
          <h2 class="section-heading">Oops</h2>
          <p class="section-intro">${error.message}</p>
        </section>
      `;
    });
};

loadContent(url);
updateMasthead(url);

document.addEventListener("click", (event) => {
  const clickedLink = event.target.closest(".nav-link[href]");

  if (!clickedLink) return;

  const hrefValue = clickedLink.getAttribute("href");

  if (!hrefValue || !hrefValue.endsWith(".html")) return;

  event.preventDefault();
  loadContent(hrefValue);
});

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("nav-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
} 