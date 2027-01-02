const SUPABASE_URL = "https://lguarcmoobfvfqlpybz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vJe1ooaZaD8GQ-LtOmTpOQ_9to7hQZA";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


const MENU_ITEMS = [
  // Starters
  { name: "Truffle Paneer Tikka", cat: "Starters", price: 380, veg: true, chef: true, desc: "Char-grilled cottage cheese finished with subtle truffle butter and mint chutney." },
  { name: "Crispy Lotus Stem", cat: "Starters", price: 340, veg: true, chef: false, desc: "Honey-chilli glazed lotus crisps topped with toasted sesame." },
  { name: "Malai Broccoli Bites", cat: "Starters", price: 320, veg: true, chef: false, desc: "Creamy cashew-cardamom marinated florets baked in the tandoor." },
  { name: "Smoked Chicken Galouti", cat: "Starters", price: 440, veg: false, chef: true, desc: "Melt-in-mouth spiced medallions served over mini saffron paratha." },
  { name: "Garlic Butter Prawns", cat: "Starters", price: 520, veg: false, chef: true, desc: "Pan-seared tiger prawns tossed in roasted garlic, herbs, and lemon butter." },

  // Mains
  { name: "Royal Paneer Lababdar", cat: "Mains", price: 460, veg: true, chef: true, desc: "Slow-simmered tomato-cashew gravy finished with cream and kasuri methi." },
  { name: "Dal Tasty Bites (24-Hr)", cat: "Mains", price: 420, veg: true, chef: true, desc: "Black lentils slow-cooked overnight with cultured butter and mild spices." },
  { name: "Wild Mushroom Masala", cat: "Mains", price: 440, veg: true, chef: false, desc: "Earthy button and shiitake mushrooms in a velvety roasted onion masala." },
  { name: "Old Delhi Butter Chicken", cat: "Mains", price: 540, veg: false, chef: true, desc: "Tandoori chicken simmered in smoked tomato makhani gravy." },
  { name: "Mutton Rogan Josh", cat: "Mains", price: 660, veg: false, chef: false, desc: "Kashmiri-style braised lamb infused with fennel, ginger, and saffron." },
  { name: "Grilled Herb Salmon", cat: "Mains", price: 780, veg: false, chef: true, desc: "Pan-seared Atlantic salmon with lemon-dill veloute and asparagus." },

  // Breads & Rice
  { name: "Awadhi Veg Dum Biryani", cat: "Breads & Rice", price: 410, veg: true, chef: false, desc: "Aged basmati layered with spiced vegetables, saffron milk, and fried onions." },
  { name: "Nizam Chicken Dum Biryani", cat: "Breads & Rice", price: 490, veg: false, chef: true, desc: "Sealed clay-pot biryani served with cooling burhani raita." },
  { name: "Truffle Garlic Naan", cat: "Breads & Rice", price: 140, veg: true, chef: false, desc: "Fluffy tandoor-baked flatbread brushed with garlic truffle butter." },
  { name: "Flaky Malabar Parotta", cat: "Breads & Rice", price: 110, veg: true, chef: false, desc: "Crisp, layered South Indian flatbread ideal for rich gravies." },

  // Desserts
  { name: "Molten Belgian Lava Cake", cat: "Desserts", price: 310, veg: true, chef: true, desc: "Warm dark chocolate cake paired with Madagascar vanilla bean gelato." },
  { name: "Saffron Pistachio Tres Leches", cat: "Desserts", price: 290, veg: true, chef: true, desc: "Light sponge soaked in saffron-cardamom milk and toasted pistachios." },
  { name: "Classic Tiramisu", cat: "Desserts", price: 340, veg: true, chef: false, desc: "Espresso-soaked savoiardi layered with whipped mascarpone cream." },

  // Drinks
  { name: "Rosemary Citrus Spritz", cat: "Drinks", price: 220, veg: true, chef: true, desc: "Refreshing sparkling orange, fresh lime, and charred rosemary sprig." },
  { name: "Mango Chilli Cooler", cat: "Drinks", price: 210, veg: true, chef: false, desc: "Alphonso mango nectar balanced with lime juice and a hint of pink salt." },
  { name: "Artisan Cold Brew", cat: "Drinks", price: 240, veg: true, chef: false, desc: "18-hour steeped single-origin Arabica coffee served over crystal ice." }
];

const STORAGE_KEY = "tasty_bites_bookings_v1";
let activeCategory = "All";
let searchQuery = "";
let vegOnly = false;

const menuGrid = document.getElementById("menuGrid");
const emptyMenuMsg = document.getElementById("emptyMenuMsg");
const bookingDateInput = document.getElementById("bookingDate");
const bookingForm = document.getElementById("bookingForm");
const receiptView = document.getElementById("receiptView");
const historyList = document.getElementById("historyList");
const emptyHistoryMsg = document.getElementById("emptyHistoryMsg");
const bookingCount = document.getElementById("bookingCount");

const todayStr = new Date().toISOString().split("T")[0];
bookingDateInput.min = todayStr;
bookingDateInput.value = todayStr;

function renderMenu() {
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = activeCategory === "All" || item.cat === activeCategory;
    const matchVeg = !vegOnly || item.veg;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchVeg && matchSearch;
  });

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div>
          <div class="menu-card-top">
            <span class="diet-badge ${item.veg ? "veg" : "non-veg"}">${item.veg ? "VEG" : "NON-VEG"}</span>
            ${item.chef ? '<span class="chef-tag">Chef\'s Special</span>' : ""}
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="menu-card-bottom">
          <span class="price">₹${item.price}</span>
          <span class="cat-label">${item.cat}</span>
        </div>
      </article>
    `
    )
    .join("");

  emptyMenuMsg.classList.toggle("hidden", filtered.length > 0);
}

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

document.getElementById("menuSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderMenu();
});

document.getElementById("vegOnlyToggle").addEventListener("change", (e) => {
  vegOnly = e.target.checked;
  renderMenu();
});

document.querySelectorAll(".slot-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    document.getElementById("bookingTime").value = btn.dataset.time;
    document.getElementById("err-time").textContent = "";
  });
});

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBookings(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  renderHistory();
}

function renderHistory() {
  const list = getBookings();
  bookingCount.textContent = list.length;

  if (list.length === 0) {
    historyList.innerHTML = "";
    emptyHistoryMsg.classList.remove("hidden");
    return;
  }

  emptyHistoryMsg.classList.add("hidden");
  historyList.innerHTML = list
    .map(
      (b) => `
      <div class="history-card">
        <div class="history-card-head">
          <strong style="color: var(--gold-light)">${b.ref}</strong>
          <button class="cancel-btn" onclick="cancelLocalBooking('${b.ref}')">Remove</button>
        </div>
        <p><strong>${b.name}</strong> • ${b.party} Guest(s)</p>
        <p style="font-size:0.84rem; color:var(--muted)">${b.date} at ${b.time}</p>
        <p style="font-size:0.8rem; color:var(--muted)">${b.seating}</p>
      </div>
    `
    )
    .join("");
}

window.cancelLocalBooking = function (ref) {
  const updated = getBookings().filter((b) => b.ref !== ref);
  saveBookings(updated);
};

bookingForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById("guestName").value.trim();
  const contact = document.getElementById("guestContact").value.trim();
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  const party = document.getElementById("partySize").value;
  const seating = document.getElementById("seatingArea").value;
  const notes = document.getElementById("specialNotes").value.trim() || "None";

  const clearErr = (id) => (document.getElementById(id).textContent = "");
  ["err-name", "err-contact", "err-date", "err-time", "err-party"].forEach(clearErr);

  if (name.length < 2) {
    document.getElementById("err-name").textContent = "Please enter your full name.";
    valid = false;
  }

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const isPhone = /^[6-9]\d{9}$/.test(contact.replace(/\D/g, ""));
  if (!isEmail && !isPhone) {
    document.getElementById("err-contact").textContent = "Enter a valid email or 10-digit mobile number.";
    valid = false;
  }

  if (!date || date < todayStr) {
    document.getElementById("err-date").textContent = "Please select today or a future date.";
    valid = false;
  }

  if (!time) {
    document.getElementById("err-time").textContent = "Please pick a time slot.";
    valid = false;
  }

  if (!valid) return;

  const ref = "TB-" + Math.floor(1000 + Math.random() * 9000);
  const { error } = await sb.from("bookings").insert([
    {
      ref_code: ref,
      guest_name: name,
      contact,
      booking_date: date,
      time_slot: time,
      party_size: Number(party),
      seating_area: seating,
      notes
    }
  ]);

  if (error) {
    document.getElementById("err-time").textContent = "Could not save booking. Please try again.";
    return;
  }

  const booking = { ref, name, contact, date, time, party, seating, notes };
  saveBookings([booking, ...getBookings()]);
  showReceipt(booking);
});

function showReceipt(b) {
  document.getElementById("recRef").textContent = b.ref;
  document.getElementById("recName").textContent = b.name;
  document.getElementById("recContact").textContent = b.contact;
  document.getElementById("recDate").textContent = b.date;
  document.getElementById("recTime").textContent = b.time;
  document.getElementById("recParty").textContent = `${b.party} Guest(s)`;
  document.getElementById("recSeating").textContent = b.seating;
  document.getElementById("recNotes").textContent = b.notes;

  bookingForm.classList.add("hidden");
  receiptView.classList.remove("hidden");
}

document.getElementById("printReceiptBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("newBookingBtn").addEventListener("click", () => {
  bookingForm.reset();
  bookingDateInput.value = todayStr;
  document.getElementById("bookingTime").value = "";
  document.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("selected"));
  receiptView.classList.add("hidden");
  bookingForm.classList.remove("hidden");
});

async function loadAdminBookings() {
  const { data, error } = await sb
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  const tbody = document.getElementById("adminBookingsBody");
  if (!tbody) return;

  if (error) {
    tbody.innerHTML = `<tr><td colspan="8" style="padding:12px;color:var(--danger);">Failed to load bookings.</td></tr>`;
    return;
  }

  tbody.innerHTML = (data || [])
    .map(
      (row) => `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:10px;color:var(--gold-light);">${row.ref_code}</td>
        <td style="padding:10px;">${row.guest_name}</td>
        <td style="padding:10px;">${row.contact}</td>
        <td style="padding:10px;">${row.booking_date} • ${row.time_slot}</td>
        <td style="padding:10px;">${row.party_size}</td>
        <td style="padding:10px;">${row.seating_area}</td>
        <td style="padding:10px;">${row.status}</td>
        <td style="padding:10px;">
          <button class="cancel-btn" onclick="updateBookingStatus('${row.id}', 'Cancelled')">Cancel</button>
        </td>
      </tr>
    `
    )
    .join("");
}

window.updateBookingStatus = async function (id, status) {
  const { error } = await sb.from("bookings").update({ status }).eq("id", id);
  if (!error) loadAdminBookings();
};

const adminLoginForm = document.getElementById("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;
    const { data, error } = await sb.auth.signInWithPassword({ email, password });

    if (error) {
      document.getElementById("adminErr").textContent = error.message;
      return;
    }

    document.getElementById("adminErr").textContent = "";
    document.getElementById("adminLoginBox").classList.add("hidden");
    document.getElementById("adminDashboard").classList.remove("hidden");
    document.getElementById("adminUserLabel").textContent = `Signed in: ${data.user.email}`;
    loadAdminBookings();
  });
}

const refreshBookingsBtn = document.getElementById("refreshBookingsBtn");
if (refreshBookingsBtn) {
  refreshBookingsBtn.addEventListener("click", loadAdminBookings);
}

const adminLogoutBtn = document.getElementById("adminLogoutBtn");
if (adminLogoutBtn) {
  adminLogoutBtn.addEventListener("click", async () => {
    await sb.auth.signOut();
    document.getElementById("adminDashboard").classList.add("hidden");
    document.getElementById("adminLoginBox").classList.remove("hidden");
  });
}

renderMenu();
renderHistory();