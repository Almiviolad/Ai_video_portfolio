// Edit this array whenever you add a new project.
// category must be one of: product, lifestyle, food, story, experimental
const projects = [
  {
    title: "Leueur Lotion",
    category: "product",
    categoryLabel: "Product commercial",
    description: "A story-led skincare product advertisement.",
    image: "assets/leueur-thumbnail.jpg",
    videoUrl: "https://player.vimeo.com/video/1254805428?fl=pl&fe=cm"
  },
  {
    title: "Wave — Find Your Flow",
    category: "food",
    categoryLabel: "Food & beverage",
    description: "An energetic beverage campaign concept.",
    image: "assets/wave-thumbnail.jpg",
    videoUrl: ""
  }
];

const categoryNames = {
  product: "Product commercials",
  lifestyle: "Lifestyle & fashion",
  food: "Food & beverage",
  story: "Brand storytelling",
  experimental: "Experimental"
};

const grid = document.getElementById("projectGrid");
const emptyState = document.getElementById("emptyState");
const filterBar = document.getElementById("filterBar");
const allCount = document.getElementById("allCount");

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const media = document.createElement("div");
  media.className = "project-media";

  if (project.image) {
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} project thumbnail`;
    img.loading = "lazy";
    img.onerror = () => {
      img.remove();
      const fallback = document.createElement("div");
      fallback.className = "project-placeholder";
      fallback.textContent = project.title.toUpperCase();
      media.prepend(fallback);
    };
    media.appendChild(img);
  } else {
    const fallback = document.createElement("div");
    fallback.className = "project-placeholder";
    fallback.textContent = project.title.toUpperCase();
    media.appendChild(fallback);
  }

  if (project.videoUrl) {
    const iframe = document.createElement("iframe");
    iframe.className = "project-video";
    iframe.src = project.videoUrl;
    iframe.title = `Video for ${project.title}`;
    media.appendChild(iframe);
  }

  const info = document.createElement("div");
  info.className = "project-info";
  const copy = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;
  copy.append(title, description);

  const category = document.createElement("span");
  category.className = "project-category";
  category.textContent = project.categoryLabel || categoryNames[project.category] || "Project";
  info.append(copy, category);
  card.append(media, info);
  return card;
}

function renderProjects(filter = "all") {
  const visibleProjects = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  grid.replaceChildren(...visibleProjects.map(createProjectCard));
  emptyState.hidden = visibleProjects.length !== 0;
  allCount.textContent = projects.length;
}

filterBar.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  filterBar.querySelectorAll(".filter-button").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderProjects(button.dataset.filter);
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
