function showPriceDetails() {
  document.getElementById("welcomeScreen").style.display = "none";
  document.getElementById("shopSection").style.display = "block";
}

function showWelcomeScreen() {
  document.getElementById("shopSection").style.display = "none";
  document.getElementById("welcomeScreen").style.display = "block";
}

// Items with Telugu script, English name, and phonetic Telugu search keywords
const items = [
  { id: 1, name: "కొబ్బరి (Coconut)", pricePerKg: 240, keywords: "kobbari kobari kobbari kaya" },
  { id: 2, name: "చింతపండు (Tamarind)", pricePerKg: 170, keywords: "chintapandu chinthapandu chinta pandu" },
  { id: 3, name: "కంది (Toor Dal)", pricePerKg: 160, keywords: "kandi pappu kandipappu kandulu" },
  { id: 4, name: "శనగ పప్పు (Chana Dal)", pricePerKg: 120, keywords: "sanaga pappu sanagapappu senaga" },
  { id: 5, name: "మినప (Urad Dal)", pricePerKg: 150, keywords: "minapa pappu minapappu minapapappu minamulu" },
  { id: 6, name: "పెసర (Moong Dal)", pricePerKg: 120, keywords: "pesara pappu pesarapappu pesalu" },
  { id: 7, name: "ఎర్ర (Erra / Red)", pricePerKg: 45, keywords: "erra yerra red" },
  { id: 8, name: "తెల్ల (Thella / White)", pricePerKg: 160, keywords: "thella tella white" },
  { id: 9, name: "నూనె లూజ్ (Loose Oil)", pricePerKg: 170, keywords: "nune noone loose oil" },
  { id: 10, name: "నూనె ప్యాకెట్ (Oil Packet)", pricePerKg: 150, keywords: "nune noone packet oil" },
  { id: 11, name: "ఆటా (Atta)", pricePerKg: 48, keywords: "aata atta godhuma pindi" },
  { id: 12, name: "ఇడ్లీ రవ్వ (Idli Rava)", pricePerKg: 45, keywords: "idli ravva rava" },
  { id: 13, name: "ఉప్మా రవ్వ (Upma Rava)", pricePerKg: 60, keywords: "upma ravva rava bombay rava" },
  { id: 14, name: "చక్కెర (Sugar)", pricePerKg: 65, keywords: "chakkera chekkera panchadara sugar" },
  { id: 15, name: "పప్పులు (Peanuts)", pricePerKg: 130, keywords: "pappulu verusenaga palli groundnuts" },
  { id: 16, name: "ధనియాలు (Coriander Seeds)", pricePerKg: 220, keywords: "dhaniyalu daniyalu" },
  { id: 17, name: "విత్తనాలు (Seeds)", pricePerKg: 180, keywords: "vithanalu vittanalu nuvvulu" },
  { id: 18, name: "బెల్లం (Jaggery)", pricePerKg: 80, keywords: "bellam" },
  { id: 19, name: "ఎండుమిర్చి (Dry Red Chilli)", pricePerKg: 320, keywords: "endumirchi endu mirchi mirapakayalu" },
  { id: 20, name: "మసూరి బియ్యం (Masoori Rice)", pricePerKg: 80, keywords: "masoori biyyam biyam sona masoori" },
  { id: 21, name: "జీలకర్ర పెద్దది (Cumin)", pricePerKg: 20, keywords: "jeelakarra jilakarra peddadi jeera" },
  { id: 22, name: "ఆవాలు (Mustard)", pricePerKg: 20, keywords: "aavalu avalu mustard" }
];

let customerCart = [];
let selectedItem = null;
let selectedKg = 1;
let selectedLabel = "1 kg";

// Render Shop Items Grid
function renderItems(list = items) {
  const grid = document.getElementById("itemsGrid");
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results">No matching items found. Try another keyword.</div>`;
    return;
  }

  list.forEach((item) => {
    const box = document.createElement("div");
    box.className = "item-box";
    box.innerHTML = `
      <div class="item-name">${item.name}</div>
      <button class="price-btn" onclick="openQtyModal(${item.id})">₹${item.pricePerKg} / kg</button>
    `;
    grid.appendChild(box);
  });
}

// Search Filter
function filterItems() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const clearBtn = document.getElementById("searchClearBtn");
  clearBtn.style.display = query ? "inline-block" : "none";

  if (!query) {
    renderItems(items);
    return;
  }

  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(query) ||
      item.keywords.toLowerCase().includes(query)
  );
  renderItems(filtered);
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("searchClearBtn").style.display = "none";
  renderItems(items);
}

// Quantity Modal Logic
function openQtyModal(itemId) {
  selectedItem = items.find((i) => i.id === itemId);
  if (!selectedItem) return;

  document.getElementById("modalItemName").textContent = selectedItem.name;
  document.getElementById("modalItemRate").textContent = `Rate: ₹${selectedItem.pricePerKg} / kg`;
  document.getElementById("customKg").value = "";

  // Default to 1 kg
  const defaultBtn = document.getElementById("btn1kg");
  selectPreset(1, "1 kg", defaultBtn);

  document.getElementById("qtyModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("qtyModal").style.display = "none";
  selectedItem = null;
}

function selectPreset(kg, label, btnElement) {
  selectedKg = kg;
  selectedLabel = label;
  document.getElementById("customKg").value = "";

  document.querySelectorAll(".qty-btn").forEach((btn) => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  updatePreview();
}

function selectCustom(val) {
  const parsed = parseFloat(val);
  document.querySelectorAll(".qty-btn").forEach((btn) => btn.classList.remove("active"));

  if (!isNaN(parsed) && parsed > 0) {
    selectedKg = parsed;
    selectedLabel = `${parsed} kg (${Math.round(parsed * 1000)} g)`;
  } else {
    selectedKg = 0;
    selectedLabel = "0 kg";
  }
  updatePreview();
}

function updatePreview() {
  if (!selectedItem) return;
  const amount = selectedItem.pricePerKg * selectedKg;
  document.getElementById("itemCalcPreview").textContent = `Item Amount: ₹${amount.toFixed(2)}`;
}

function confirmItem(anythingElse) {
  if (!selectedItem || selectedKg <= 0) {
    alert("Please enter a valid quantity.");
    return;
  }

  const totalCost = selectedItem.pricePerKg * selectedKg;
  customerCart.push({
    name: selectedItem.name,
    rate: selectedItem.pricePerKg,
    qtyLabel: selectedLabel,
    amount: totalCost
  });

  renderCart();
  closeModal();

  if (anythingElse) {
    document.getElementById("searchInput").focus();
  }
}

// Render Customer Bill
function renderCart() {
  const listEl = document.getElementById("customerList");
  const countEl = document.getElementById("itemCount");
  const totalEl = document.getElementById("grandTotal");

  if (customerCart.length === 0) {
    listEl.innerHTML = `<p class="empty-msg">No items added yet.<br>Click any item's price button to start.</p>`;
    countEl.textContent = "0 items";
    totalEl.textContent = "₹0.00";
    return;
  }

  listEl.innerHTML = "";
  let grandTotal = 0;

  customerCart.forEach((entry, index) => {
    grandTotal += entry.amount;
    const row = document.createElement("div");
    row.className = "taken-row";
    row.innerHTML = `
      <div class="taken-row-info">
        <strong>${entry.name}</strong>
        <span>${entry.qtyLabel} @ ₹${entry.rate}/kg</span>
      </div>
      <div>
        <strong>₹${entry.amount.toFixed(2)}</strong>
        <button class="remove-btn" onclick="removeCartItem(${index})" title="Remove">×</button>
      </div>
    `;
    listEl.appendChild(row);
  });

  countEl.textContent = `${customerCart.length} ${customerCart.length === 1 ? "item" : "items"}`;
  totalEl.textContent = `₹${grandTotal.toFixed(2)}`;
}

function removeCartItem(index) {
  customerCart.splice(index, 1);
  renderCart();
}

function resetCustomer() {
  customerCart = [];
  renderCart();
}

// Column 3: Price to Grams Checker Logic
function populateBudgetDropdown() {
  const select = document.getElementById("budgetItemSelect");
  select.innerHTML = "";
  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.name} — ₹${item.pricePerKg}/kg`;
    select.appendChild(option);
  });
}

function setQuickRupees(amount) {
  document.getElementById("budgetAmountInput").value = amount;
  calculateGramsFromRupees();
}

function calculateGramsFromRupees() {
  const itemId = parseInt(document.getElementById("budgetItemSelect").value, 10);
  const rupees = parseFloat(document.getElementById("budgetAmountInput").value);
  const item = items.find((i) => i.id === itemId);

  const outputEl = document.getElementById("gramsOutput");
  const subEl = document.getElementById("gramsSubOutput");
  const addBtn = document.getElementById("addBudgetItemBtn");

  if (!item || isNaN(rupees) || rupees <= 0) {
    outputEl.textContent = "0 g";
    subEl.textContent = "Enter amount to check weight";
    addBtn.disabled = true;
    return;
  }

  const grams = (rupees / item.pricePerKg) * 1000;
  const kg = grams / 1000;

  outputEl.textContent = grams >= 1000 ? `${kg.toFixed(2)} kg (${Math.round(grams)} g)` : `${Math.round(grams)} g`;
  subEl.textContent = `For ₹${rupees} @ ₹${item.pricePerKg}/kg`;
  addBtn.disabled = false;
}

function addBudgetItemToBill() {
  const itemId = parseInt(document.getElementById("budgetItemSelect").value, 10);
  const rupees = parseFloat(document.getElementById("budgetAmountInput").value);
  const item = items.find((i) => i.id === itemId);

  if (!item || isNaN(rupees) || rupees <= 0) return;

  const grams = Math.round((rupees / item.pricePerKg) * 1000);
  const label = grams >= 1000 ? `${(grams / 1000).toFixed(2)} kg` : `${grams} g`;

  customerCart.push({
    name: item.name,
    rate: item.pricePerKg,
    qtyLabel: `${label} (by ₹)`,
    amount: rupees
  });

  renderCart();
  document.getElementById("budgetAmountInput").value = "";
  calculateGramsFromRupees();
}

// Initialize on load
renderItems();
populateBudgetDropdown();
