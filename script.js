// 1. ARRAYS: Store 12 image objects with title, category, and Unsplash image URL
const galleryImages = [
  {
    title: "Alpine Lake Reflections",
    category: "Nature",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Misty Pine Forest",
    category: "Nature",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Sunlit Woodland Path",
    category: "Nature",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Mountain Ridge Dusk",
    category: "Nature",
    url: "https://images.unsplash.com/photo-1577390722917-7ffb345d43b2?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Glass Skyscrapers",
    category: "Architecture",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Minimalist Living Space",
    category: "Architecture",
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Modern Facade Geometry",
    category: "Architecture",
    url: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Curved Museum Roof",
    category: "Architecture",
    url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Laptop and Code Screen",
    category: "Technology",
    url: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Circuit Board Macro",
    category: "Technology",
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Developer Desk Setup",
    category: "Technology",
    url: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Electronic Hardware",
    category: "Technology",
    url: "https://images.unsplash.com/photo-1557855506-3619a44bab73?auto=format&fit=crop&w=900&q=80"
  }
];

// Inline SVG fallback image in case an external photo fails to load
const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="675" viewBox="0 0 900 675">' +
      '<rect width="900" height="675" fill="#e2e8f0"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
      'font-family="sans-serif" font-size="24" fill="#64748b">Image Unavailable</text>' +
    "</svg>"
  );

// Track the currently visible images and the active modal index
let filteredImages = galleryImages;
let currentImageIndex = 0;

// DOM Elements
const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalCounter = document.getElementById("modalCounter");
const closeModalBtn = document.getElementById("closeModalBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// 2. FUNCTIONS & LOOPS: Render gallery cards from an array of images
function renderGallery(imagesToDisplay) {
  galleryGrid.innerHTML = "";

  for (let i = 0; i < imagesToDisplay.length; i++) {
    const item = imagesToDisplay[i];

    const card = document.createElement("figure");
    card.className = "gallery-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Preview " + item.title);

    const imageWrap = document.createElement("div");
    imageWrap.className = "gallery-image-wrap";

    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.title;
    img.loading = "lazy";

    // Use fallback image if loading fails
    img.addEventListener("error", function () {
      if (img.src !== FALLBACK_IMAGE) {
        img.src = FALLBACK_IMAGE;
      }
    });

    const caption = document.createElement("figcaption");
    caption.className = "gallery-caption";

    const title = document.createElement("h2");
    title.className = "gallery-title";
    title.textContent = item.title;

    const category = document.createElement("p");
    category.className = "gallery-category";
    category.textContent = item.category;

    imageWrap.appendChild(img);
    caption.appendChild(title);
    caption.appendChild(category);
    card.appendChild(imageWrap);
    card.appendChild(caption);

    // 5. EVENTS: Open modal when clicking a card (or pressing Enter/Space)
    card.addEventListener("click", function () {
      openModal(i);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(i);
      }
    });

    galleryGrid.appendChild(card);
  }
}

// 3. CONDITIONALS & LOOPS: Filter images by category
function filterImages(selectedCategory) {
  if (selectedCategory === "All") {
    filteredImages = galleryImages;
  } else {
    const matchingImages = [];
    for (let i = 0; i < galleryImages.length; i++) {
      if (galleryImages[i].category === selectedCategory) {
        matchingImages.push(galleryImages[i]);
      }
    }
    filteredImages = matchingImages;
  }

  renderGallery(filteredImages);
}

// Update active styling on category buttons
function setActiveFilterButton(activeButton) {
  for (let i = 0; i < filterButtons.length; i++) {
    const btn = filterButtons[i];
    if (btn === activeButton) {
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
    } else {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    }
  }
}

// Modal functions
function updateModalContent() {
  const activeImage = filteredImages[currentImageIndex];
  if (!activeImage) {
    return;
  }

  modalImage.src = activeImage.url;
  modalImage.alt = activeImage.title;
  modalTitle.textContent = activeImage.title;
  modalCategory.textContent = activeImage.category;
  modalCounter.textContent = currentImageIndex + 1 + " / " + filteredImages.length;

  // 4. CONDITIONALS: Prevent navigation beyond the first and last image
  if (currentImageIndex === 0) {
    prevBtn.disabled = true;
  } else {
    prevBtn.disabled = false;
  }

  if (currentImageIndex === filteredImages.length - 1) {
    nextBtn.disabled = true;
  } else {
    nextBtn.disabled = false;
  }
}

function openModal(index) {
  currentImageIndex = index;
  updateModalContent();
  imageModal.hidden = false;
  document.body.style.overflow = "hidden";
  closeModalBtn.focus();
}

function closeModal() {
  imageModal.hidden = true;
  document.body.style.overflow = "";
}

function showPreviousImage() {
  if (currentImageIndex > 0) {
    currentImageIndex = currentImageIndex - 1;
    updateModalContent();
  }
}

function showNextImage() {
  if (currentImageIndex < filteredImages.length - 1) {
    currentImageIndex = currentImageIndex + 1;
    updateModalContent();
  }
}

// Fallback handler for modal image
modalImage.addEventListener("error", function () {
  if (modalImage.src !== FALLBACK_IMAGE) {
    modalImage.src = FALLBACK_IMAGE;
  }
});

// 5. EVENTS: Category filter button click events
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    const selectedCategory = this.getAttribute("data-category");
    setActiveFilterButton(this);
    filterImages(selectedCategory);
  });
}

// Modal navigation & close events
closeModalBtn.addEventListener("click", closeModal);
prevBtn.addEventListener("click", showPreviousImage);
nextBtn.addEventListener("click", showNextImage);

// Close modal when clicking outside the modal content box
imageModal.addEventListener("click", function (event) {
  if (event.target === imageModal) {
    closeModal();
  }
});

// Close modal with Escape key and support ArrowLeft / ArrowRight navigation
document.addEventListener("keydown", function (event) {
  if (imageModal.hidden) {
    return;
  }

  if (event.key === "Escape") {
    closeModal();
  } else if (event.key === "ArrowLeft") {
    showPreviousImage();
  } else if (event.key === "ArrowRight") {
    showNextImage();
  }
});

// Initial render on page load
renderGallery(filteredImages);
