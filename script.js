// ========== Menu Data (Grouped by Category) ==========
const MENU_ITEMS = [
  {
    id: 1,
    name: "Crispy Paneer Tikka",
    category: "Starters",
    description: "Char-grilled cottage cheese cubes marinated in yogurt, ginger, and spices.",
    price: "₹260",
    isVeg: true,
  },
  {
    id: 2,
    name: "Pepper Chicken 65",
    category: "Starters",
    description: "South Indian spiced chicken bites tossed with curry leaves and crushed pepper.",
    price: "₹320",
    isVeg: false,
  },
  {
    id: 3,
    name: "Smoked Tomato Soup",
    category: "Starters",
    description: "Roasted heirloom tomatoes blended with basil and toasted sourdough croutons.",
    price: "₹190",
    isVeg: true,
  },
  {
    id: 4,
    name: "Malabar Prawn Curry",
    category: "Mains",
    description: "Slow-simmered coconut gravy with tamarind, served with steamed rice.",
    price: "₹490",
    isVeg: false,
  },
  {
    id: 5,
    name: "Paneer Butter Masala",
    category: "Mains",
    description: "Silky spiced tomato-cashew gravy paired with garlic naan.",
    price: "₹380",
    isVeg: true,
  },
  {
    id: 6,
    name: "Herb Grilled Chicken Bowl",
    category: "Mains",
    description: "Charred chicken breast, quinoa pilaf, roasted veggies, and lemon herb dressing.",
    price: "₹420",
    isVeg: false,
  },
  {
    id: 7,
    name: "Warm Gulab Jamun Skillet",
    category: "Desserts",
    description: "Cardamom-infused dumplings served warm with vanilla bean ice cream.",
    price: "₹210",
    isVeg: true,
  },
  {
    id: 8,
    name: "Dark Chocolate Tart",
    category: "Desserts",
    description: "Rich ganache tart finished with sea salt flakes and berry compote.",
    price: "₹250",
    isVeg: true,
  },
  {
    id: 9,
    name: "Filter Coffee Cold Brew",
    category: "Drinks",
    description: "Slow-steeped chicory-blend coffee poured over chilled milk.",
    price: "₹160",
    isVeg: true,
  },
  {
    id: 10,
    name: "Mint Lime Cooler",
    category: "Drinks",
    description: "Fresh lime juice, muddled mint leaves, sparkling water, and black salt.",
    price: "₹140",
    isVeg: true,
  },
];

const CATEGORIES = ["Starters", "Mains", "Desserts", "Drinks"];
const STORAGE_KEY = "spiceRouteLatestBooking";

// ========== DOM References ==========
const menuContainer = document.getElementById("menu-container");
const tabButtons = document.querySelectorAll(".tab-btn");
const bookingForm = document.getElementById("booking-form");
const confirmationScreen = document.getElementById("confirmation-screen");
const bookingSummary = document.getElementById("booking-summary");
const newBookingBtn = document.getElementById("new-booking-btn");
const dateInput = document.getElementById("date");

// ========== Helpers ==========
function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeHTML(value) {
  const div = document.createElement("div");
  div.textContent = String(value);
  return div.innerHTML;
}

function generateBookingRef() {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `SRB-${randomNum}`;
}

// ========== Menu Rendering ==========
function renderMenu(selectedCategory = "All") {
  const categoriesToShow =
    selectedCategory === "All" ? CATEGORIES : [selectedCategory];

  menuContainer.innerHTML = "";

  categoriesToShow.forEach((category) => {
    const items = MENU_ITEMS.filter((item) => item.category === category);
    if (items.length === 0) return;

    const groupEl = document.createElement("div");
    groupEl.className = "menu-group";

    const headingEl = document.createElement("h3");
    headingEl.className = "menu-group-title";
    headingEl.textContent = category;

    const gridEl = document.createElement("div");
    gridEl.className = "menu-grid";

    items.forEach((item) => {
      const cardEl = document.createElement("article");
      cardEl.className = "menu-card";

      const badgeClass = item.isVeg ? "diet-veg" : "diet-nonveg";
      const badgeLabel = item.isVeg ? "Veg" : "Non-Veg";

      cardEl.innerHTML = `
        <div>
          <div class="menu-card-top">
            <div>
              <h4>${escapeHTML(item.name)}</h4>
              <p>${escapeHTML(item.description)}</p>
            </div>
            <span class="menu-price">${escapeHTML(item.price)}</span>
          </div>
        </div>
        <span class="diet-badge ${badgeClass}">${badgeLabel}</span>
      `;

      gridEl.appendChild(cardEl);
    });

    groupEl.appendChild(headingEl);
    groupEl.appendChild(gridEl);
    menuContainer.appendChild(groupEl);
  });
}

// Category tab click handler
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;

    tabButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    renderMenu(category);
  });
});

// ========== Validation ==========
function setFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`error-${fieldId}`);
  const groupEl = input.closest(".form-group");

  errorEl.textContent = message;
  groupEl.classList.toggle("has-error", Boolean(message));
}

function isValidContact(value) {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = trimmed.replace(/[\s\-()+]/g, "");
  const phonePattern = /^\d{7,15}$/;
  return emailPattern.test(trimmed) || phonePattern.test(digitsOnly);
}

function validateBookingForm(data) {
  let isValid = true;
  const today = getTodayISO();

  // Full Name
  if (!data.fullName.trim()) {
    setFieldError("fullName", "Please enter your full name.");
    isValid = false;
  } else if (data.fullName.trim().length < 2) {
    setFieldError("fullName", "Name must be at least 2 characters.");
    isValid = false;
  } else {
    setFieldError("fullName", "");
  }

  // Contact (Email or Phone)
  if (!data.contact.trim()) {
    setFieldError("contact", "Please enter an email address or phone number.");
    isValid = false;
  } else if (!isValidContact(data.contact)) {
    setFieldError("contact", "Enter a valid email (e.g., name@example.com) or phone number.");
    isValid = false;
  } else {
    setFieldError("contact", "");
  }

  // Date
  if (!data.date) {
    setFieldError("date", "Please select a reservation date.");
    isValid = false;
  } else if (data.date < today) {
    setFieldError("date", "Date cannot be in the past. Choose today or later.");
    isValid = false;
  } else {
    setFieldError("date", "");
  }

  // Time
  if (!data.time) {
    setFieldError("time", "Please select a time slot.");
    isValid = false;
  } else {
    setFieldError("time", "");
  }

  // Party Size
  const guests = Number(data.partySize);
  if (!data.partySize || Number.isNaN(guests)) {
    setFieldError("partySize", "Please enter the number of guests.");
    isValid = false;
  } else if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
    setFieldError("partySize", "Party size must be between 1 and 12 guests.");
    isValid = false;
  } else {
    setFieldError("partySize", "");
  }

  return isValid;
}

// ========== Confirmation Summary ==========
function renderConfirmation(booking) {
  bookingSummary.innerHTML = `
    <div class="summary-row">
      <span class="summary-label">Booking Reference</span>
      <span class="summary-value">${escapeHTML(booking.refId)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Guest Name</span>
      <span class="summary-value">${escapeHTML(booking.fullName)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Contact</span>
      <span class="summary-value">${escapeHTML(booking.contact)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Date</span>
      <span class="summary-value">${escapeHTML(booking.date)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Time</span>
      <span class="summary-value">${escapeHTML(booking.time)}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Party Size</span>
      <span class="summary-value">${escapeHTML(booking.partySize)} ${Number(booking.partySize) === 1 ? "Guest" : "Guests"}</span>
    </div>
    <div class="summary-row">
      <span class="summary-label">Special Requests</span>
      <span class="summary-value">${escapeHTML(booking.notes || "None")}</span>
    </div>
  `;

  bookingForm.classList.add("hidden");
  confirmationScreen.classList.remove("hidden");
}

// Form Submit
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = {
    fullName: document.getElementById("fullName").value,
    contact: document.getElementById("contact").value,
    date: dateInput.value,
    time: document.getElementById("time").value,
    partySize: document.getElementById("partySize").value,
    notes: document.getElementById("notes").value.trim(),
  };

  if (!validateBookingForm(formData)) {
    const firstError = bookingForm.querySelector(".has-error input, .has-error select");
    if (firstError) firstError.focus();
    return;
  }

  const booking = {
    refId: generateBookingRef(),
    ...formData,
  };

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
  } catch {
    // Ignore storage quota/privacy mode issues
  }

  renderConfirmation(booking);
});

// Clear error as user types/changes
["fullName", "contact", "date", "time", "partySize"].forEach((fieldId) => {
  const el = document.getElementById(fieldId);
  el.addEventListener("input", () => setFieldError(fieldId, ""));
  el.addEventListener("change", () => setFieldError(fieldId, ""));
});

// Reset to book another table
newBookingBtn.addEventListener("click", () => {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage issues
  }

  bookingForm.reset();
  dateInput.min = getTodayISO();
  confirmationScreen.classList.add("hidden");
  bookingForm.classList.remove("hidden");
});

// ========== Initial Boot ==========
function init() {
  dateInput.min = getTodayISO();
  renderMenu("All");

  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.refId && parsed.fullName) {
        renderConfirmation(parsed);
      }
    }
  } catch {
    // Ignore malformed storage data
  }
}

init();