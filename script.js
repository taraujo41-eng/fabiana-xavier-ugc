const PORTFOLIO_VIDEOS = [
  {
    id: "olay",
    brand: "Olay Regenerist",
    title: "Micro-Sculpting Cream Ritual",
    category: "skincare",
    categoryLabel: "Skincare & Beauty",
    duration: "0:29",
    video: "assets/videos/olay-regenerist.mp4",
    poster: "assets/posters/video_01.jpg",
    description: "Gifted campaign demo with English voiceover highlighting Triple Collagen Peptide benefits and daily radiance."
  },
  {
    id: "lancome",
    brand: "Lancôme",
    title: "Rose Sugar Scrub Unboxing",
    category: "skincare",
    categoryLabel: "Skincare & Beauty",
    duration: "0:31",
    video: "assets/videos/lancome-rose-sugar.mp4",
    poster: "assets/posters/video_05.jpg",
    description: "Luxury skincare unboxing and routine storytelling with warm natural daylight and voiceover."
  },
  {
    id: "garnier",
    brand: "Garnier",
    title: "Micellar Water Vitamin C",
    category: "skincare",
    categoryLabel: "Skincare & Beauty",
    duration: "0:15",
    video: "assets/videos/garnier-micellar.mp4",
    poster: "assets/posters/video_02.jpg",
    description: "Fast-paced, high-retention cleansing demo showcasing effortless glow and gentle makeup removal."
  },
  {
    id: "axisy",
    brand: "AXIS-Y",
    title: "Skincare Unboxing & Texture",
    category: "skincare",
    categoryLabel: "Skincare & Beauty",
    duration: "0:32",
    video: "assets/videos/skincare-unboxing.mp4",
    poster: "assets/posters/video_04_mid.jpg",
    description: "Up-close product unboxing and tactile texture reveal designed for beauty paid social ads."
  },
  {
    id: "glow",
    brand: "Tarte & Laura Geller",
    title: "Golden Hour Glow Demo",
    category: "skincare",
    categoryLabel: "Skincare & Beauty",
    duration: "0:09",
    video: "assets/videos/glow-beauty-demo.mp4",
    poster: "assets/posters/video_09.jpg",
    description: "Sunlit beauty application clip emphasizing natural luminosity, texture, and finish."
  },
  {
    id: "ninja",
    brand: "Ninja CrispiPro",
    title: "Countertop Glass System Unboxing",
    category: "home",
    categoryLabel: "Home & Lifestyle",
    duration: "0:30",
    video: "assets/videos/ninja-crispipro.mp4",
    poster: "assets/posters/video_03.jpg",
    description: "Engaging kitchen appliance unboxing showcasing nontoxic glassware and modern home utility."
  },
  {
    id: "ryze",
    brand: "RYZE",
    title: "Mushroom Coffee Morning Ritual",
    category: "wellness",
    categoryLabel: "Health & Wellness",
    duration: "0:15",
    video: "assets/videos/ryze-mushroom-coffee.mp4",
    poster: "assets/posters/video_07.jpg",
    description: "Aesthetic morning wellness pour and product showcase filmed in a clean kitchen setting."
  },
  {
    id: "nulla",
    brand: "Nulla",
    title: "Protein Bar & Coffee Pairing",
    category: "wellness",
    categoryLabel: "Health & Wellness",
    duration: "0:18",
    video: "assets/videos/nulla-protein-bar.mp4",
    poster: "assets/posters/video_06.jpg",
    description: "Clean-ingredient snack integration paired with a cozy morning coffee routine."
  },
  {
    id: "decor",
    brand: "Home Décor",
    title: "Sunlit Living Room Styling",
    category: "decor",
    categoryLabel: "Home Décor",
    duration: "0:24",
    video: "assets/videos/home-decor-styling.mp4",
    poster: "assets/posters/video_08.jpg",
    description: "Editorial interior styling tour highlighting neutral textures, gallery wall curation, and cozy accents."
  },
  {
    id: "adidas",
    brand: "Adidas",
    title: "Monochrome Athleisure GRWM",
    category: "fashion",
    categoryLabel: "Fashion",
    duration: "0:23",
    video: "assets/videos/adidas-athleisure-grwm.mp4",
    poster: "assets/posters/video_10.jpg",
    description: "Effortless outfit styling and fit check highlighting movement, comfort, and elevated everyday wear."
  }
];

const gridEl = document.getElementById("videoGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalCat = document.getElementById("modalCat");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");

let currentList = [...PORTFOLIO_VIDEOS];
let activeIndex = 0;

function renderGrid(filter = "all") {
  currentList =
    filter === "all"
      ? [...PORTFOLIO_VIDEOS]
      : PORTFOLIO_VIDEOS.filter((item) => item.category === filter);

  gridEl.innerHTML = currentList
    .map(
      (item, idx) => `
      <article class="video-card" data-idx="${idx}" tabindex="0" role="button" aria-label="Play ${item.brand} — ${item.title}">
        <img class="poster" src="${item.poster}" alt="${item.brand} — ${item.title}" loading="lazy" />
        <div class="video-overlay">
          <div class="video-top">
            <span class="video-pill">${item.categoryLabel}</span>
            <span class="video-dur">${item.duration}</span>
          </div>
          <div class="play-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <div class="video-bottom">
            <h3 class="video-brand">${item.brand}</h3>
            <p class="video-subtitle">${item.title}</p>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  gridEl.querySelectorAll(".video-card").forEach((card) => {
    const open = () => openModal(Number(card.dataset.idx));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function openModal(idx) {
  activeIndex = (idx + currentList.length) % currentList.length;
  const item = currentList[activeIndex];
  modalCat.textContent = item.categoryLabel;
  modalTitle.textContent = `${item.brand} — ${item.title}`;
  modalDesc.textContent = item.description;
  modalVideo.src = item.video;
  modalVideo.poster = item.poster;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalVideo.play().catch(() => {});
}

function closeModal() {
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderGrid(btn.dataset.filter);
  });
});

modalClose.addEventListener("click", closeModal);
modalPrev.addEventListener("click", () => openModal(activeIndex - 1));
modalNext.addEventListener("click", () => openModal(activeIndex + 1));
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") openModal(activeIndex - 1);
  if (e.key === "ArrowRight") openModal(activeIndex + 1);
});

// Copy email button
const copyBtn = document.getElementById("copyEmailBtn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("fabianaxavierugc@gmail.com");
      copyBtn.textContent = "Email Copied ✓";
      setTimeout(() => (copyBtn.textContent = "Copy Email Address"), 2200);
    } catch {
      window.location.href = "mailto:fabianaxavierugc@gmail.com";
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderGrid("all");
