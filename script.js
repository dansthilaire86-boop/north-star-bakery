// Data Structure 1: Array of product objects for North Star Bakery
const bakeryMenu = [
  { id: "sourdough", name: "Signature Country Sourdough", price: 8.50, category: "Breads" },
  { id: "baguette", name: "French Herb Baguette", price: 5.00, category: "Breads" },
  { id: "croissant", name: "Butter Almond Croissant", price: 4.75, category: "Pastries" },
  { id: "cinnamon-roll", name: "Maple Pecan Cinnamon Roll", price: 5.25, category: "Pastries" },
  { id: "berry-tart", name: "Seasonal Berry Tart", price: 6.50, category: "Pastries" },
  { id: "celebration-cake", name: "Vanilla Bean Celebration Cake", price: 38.00, category: "Cakes" }
];

// Data Structure 2: Array storing user-selected favorite items
let savedFavorites = [];

const STORAGE_KEY = "northStarFavorites";

// Load saved favorites from localStorage on page load
function loadFavoritesFromStorage() {
  const storedData = localStorage.getItem(STORAGE_KEY);
  if (storedData) {
    savedFavorites = JSON.parse(storedData);
  }
}

// Save updated favorites array to localStorage
function saveFavoritesToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedFavorites));
}

// Add or remove an item from savedFavorites
function toggleFavorite(productId) {
  const product = bakeryMenu.find((item) => item.id === productId);
  if (!product) return;

  const existingIndex = savedFavorites.findIndex((item) => item.id === productId);
  if (existingIndex > -1) {
    savedFavorites.splice(existingIndex, 1);
  } else {
    savedFavorites.push(product);
  }

  saveFavoritesToStorage();
  renderFavoritesBox();
  updateFavoriteButtons();
}

// Update button labels/states on products.html
function updateFavoriteButtons() {
  const buttons = document.querySelectorAll(".fav-btn");
  buttons.forEach((btn) => {
    const id = btn.getAttribute("data-id");
    const isSaved = savedFavorites.some((item) => item.id === id);
    btn.textContent = isSaved ? "Saved to Pre-Order List ✓" : "Save to Pre-Order List";
    btn.classList.toggle("is-saved", isSaved);
  });
}

// Dynamically render the Saved Pre-Order Favorites box on products.html
function renderFavoritesBox() {
  const listEl = document.getElementById("favorites-list");
  const countEl = document.getElementById("favorites-count");
  if (!listEl || !countEl) return;

  countEl.textContent = savedFavorites.length;
  listEl.innerHTML = "";

  if (savedFavorites.length === 0) {
    listEl.innerHTML = "<li>No items saved yet. Click a product button above to start your pre-order list.</li>";
    return;
  }

  savedFavorites.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} ($${item.price.toFixed(2)}) `;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-fav-btn";
    removeBtn.addEventListener("click", () => toggleFavorite(item.id));

    li.appendChild(removeBtn);
    listEl.appendChild(li);
  });
}

// Pre-fill the Item Details field on contact.html from localStorage
function prefillOrderForm() {
  const detailsField = document.getElementById("item-details");
  const storageNotice = document.getElementById("storage-notice");
  if (!detailsField) return;

  if (savedFavorites.length > 0 && detailsField.value.trim() === "") {
    const summary = savedFavorites.map((item) => `- ${item.name} ($${item.price.toFixed(2)})`).join("\n");
    detailsField.value = `Pre-Order Favorites:\n${summary}`;
    if (storageNotice) {
      storageNotice.textContent = `Loaded ${savedFavorites.length} saved item(s) from your Pre-Order Favorites list.`;
    }
  }
}

// Display or clear error feedback near a specific input field
function setFieldError(inputEl, errorElId, message) {
  const errorEl = document.getElementById(errorElId);
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputEl) {
    inputEl.classList.toggle("input-invalid", Boolean(message));
  }
}

// Validate contact.html form inputs and prevent invalid submission
function validateContactForm(event) {
  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const dateInput = document.getElementById("pickup-date");
  const detailsInput = document.getElementById("item-details");
  const statusEl = document.getElementById("form-status");

  let isValid = true;

  // Check 1: Required Name (minimum 2 characters)
  if (!nameInput || nameInput.value.trim().length < 2) {
    setFieldError(nameInput, "name-error", "Please enter your full name (at least 2 characters).");
    isValid = false;
  } else {
    setFieldError(nameInput, "name-error", "");
  }

  // Check 2: Valid Email Format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput || !emailPattern.test(emailInput.value.trim())) {
    setFieldError(emailInput, "email-error", "Please enter a valid email address (for example, name@example.com).");
    isValid = false;
  } else {
    setFieldError(emailInput, "email-error", "");
  }

  // Check 3: Required Pickup Date (not empty and not in the past)
  const today = new Date().toISOString().split("T")[0];
  if (!dateInput || !dateInput.value) {
    setFieldError(dateInput, "date-error", "Please select a preferred pickup date.");
    isValid = false;
  } else if (dateInput.value < today) {
    setFieldError(dateInput, "date-error", "Pickup date cannot be in the past. Please choose today or a future date.");
    isValid = false;
  } else {
    setFieldError(dateInput, "date-error", "");
  }

  // Check 4: Required Item Details (minimum 5 characters)
  if (!detailsInput || detailsInput.value.trim().length < 5) {
    setFieldError(detailsInput, "details-error", "Please describe the bakery items or inquiry details (at least 5 characters).");
    isValid = false;
  } else {
    setFieldError(detailsInput, "details-error", "");
  }

  if (!isValid) {
    event.preventDefault();
    if (statusEl) {
      statusEl.textContent = "Please fix the highlighted fields above before submitting your request.";
    }
  } else {
    event.preventDefault();
    if (statusEl) {
      statusEl.textContent = "Thank you! Your North Star Bakery pre-order inquiry has been validated and received.";
    }
  }
}

// Initialize features once the DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  loadFavoritesFromStorage();

  const favButtons = document.querySelectorAll(".fav-btn");
  favButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleFavorite(btn.getAttribute("data-id"));
    });
  });

  const clearBtn = document.getElementById("clear-favorites-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      savedFavorites = [];
      saveFavoritesToStorage();
      renderFavoritesBox();
      updateFavoriteButtons();
    });
  }

  renderFavoritesBox();
  updateFavoriteButtons();
  prefillOrderForm();

  const contactForm = document.getElementById("inquiry-form");
  if (contactForm) {
    contactForm.addEventListener("submit", validateContactForm);
  }
});
