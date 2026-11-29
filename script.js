function showPriceDetails() {
  document.getElementById("welcomeScreen").style.display = "none";
  document.getElementById("shopSection").style.display = "block";
}

function showWelcomeScreen() {
  document.getElementById("shopSection").style.display = "none";
  document.getElementById("welcomeScreen").style.display = "block";
}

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
  { id: 22, name: "ఆవాలు (Mustard)", pricePerKg: 20, keywords: "aavalu avalu" },
  { id: 23, name: "మెంతులు (Fenugreek)", pricePerKg: 20, keywords: "menthulu mentulu" },
  { id: 24, name: "సబ్బు 3 (Soap 3-Pack)", pricePerKg: 120, keywords: "sabbu sabbulu soap" },
  { id: 25, name: "ఉల్లిపాయలు (Onions)", pricePerKg: 15, keywords: "ullipayalu ullipaya ulli erragadda" },
  { id: 26, name: "బంగాళదుంపలు (Potatoes)", pricePerKg: 15, keywords: "bangaladumpalu bangala dumpa aalu" }
];

let customerItems = [];
let currentItem = null;
let selectedWeight = 1;
let selectedLabel = "1 kg";

const itemsGrid = document.getElementById("itemsGrid");

function renderItems(listToRender) {
  itemsGrid.innerHTML = "";

  if (listToRender.length === 0) {
    itemsGrid.innerHTML = `<div class="no-results">No matching item found.</div>`;
    return;
  }

  listToRender.forEach(item => {
    const box = document.createElement("div");
    box.className = "item-box";
    box.innerHTML = `
      <div class="item-name">${item.name}</div>
      <button class="price-btn" onclick="openQtyModal(${item.id})">
        ₹${item.pricePerKg} / kg
      </button>
    `;
    itemsGrid.appendChild(box);
  });
}

function populateBudgetDropdown() {
  const select = document.getElementById("budgetItemSelect");
  select.innerHTML = items.map(item =>
    `<option value="${item.id}">${item.name} — ₹${item.pricePerKg}/kg</option>`
  ).join("");
}

function filterItems() {
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("searchClearBtn");
  const query = searchInput.value.trim().toLowerCase();

  clearBtn.style.display = query.length > 0 ? "block" : "none";

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(query) ||
    item.keywords.toLowerCase().includes(query)
  );
  renderItems(filtered);
}

function clearSearch() {
  const searchInput = document.getElementById("searchInput");
  searchInput.value = "";
  document.getElementById("searchClearBtn").style.display = "none";
  renderItems(items);
  searchInput.focus();
}

renderItems(items);
populateBudgetDropdown();

function openQtyModal(itemId) {
  currentItem = items.find(i => i.id === itemId);
  document.getElementById("modalItemName").textContent = currentItem.name;
  document.getElementById("modalItemRate").textContent = `Rate: ₹${currentItem.pricePerKg} per kg`;
  document.getElementById("customKg").value = "";

  const defaultBtn = document.getElementById("btn1kg");
  selectPreset(1, "1 kg", defaultBtn);

  document.getElementById("qtyModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("qtyModal").style.display = "none";
}

function selectPreset(weight, label, btnElement) {
  selectedWeight = weight;
  selectedLabel = label;
  document.getElementById("customKg").value = "";

  document.querySelectorAll(".qty-btn").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  updateModalPreview();
}

function selectCustom(val) {
  document.querySelectorAll(".qty-btn").forEach(btn => btn.classList.remove("active"));
  const weight = parseFloat(val);
  if (!isNaN(weight) && weight > 0) {
    selectedWeight = weight;
    selectedLabel = `${weight} kg`;
  } else {
    selectedWeight = 0;
    selectedLabel = "0 kg";
  }
  updateModalPreview();
}

function updateModalPreview() {
  if (!currentItem) return;
  const amount = currentItem.pricePerKg * selectedWeight;
  document.getElementById("itemCalcPreview").textContent =
    `Item Amount (${selectedLabel}): ₹${amount.toFixed(2)}`;
}

function confirmItem(anythingElse) {
  if (!currentItem || selectedWeight <= 0) {
    alert("Please enter a valid quantity.");
    return;
  }

  const amount = currentItem.pricePerKg * selectedWeight;
  customerItems.push({
    name: currentItem.name,
    rate: currentItem.pricePerKg,
    qtyLabel: selectedLabel,
    weight: selectedWeight,
    amount: amount
  });

  renderTotal();
  closeModal();

  if (anythingElse) {
    clearSearch();
  }
}

function removeCustomerItem(index) {
  customerItems.splice(index, 1);
  renderTotal();
}

function resetCustomer() {
  customerItems = [];
  renderTotal();
}

function renderTotal() {
  const listEl = document.getElementById("customerList");
  const countEl = document.getElementById("itemCount");
  const totalEl = document.getElementById("grandTotal");

  if (customerItems.length === 0) {
    listEl.innerHTML = `<p class="empty-msg">No items added yet.<br>Click any item's price button to start.</p>`;
    countEl.textContent = "0 items";
    totalEl.textContent = "₹0.00";
    return;
  }

  let grandTotal = 0;
  listEl.innerHTML = customerItems.map((entry, idx) => {
    grandTotal += entry.amount;
    return `
      <div class="taken-row">
        <div class="taken-row-info">
          <strong>${entry.name}</strong>
          <span>${entry.qtyLabel} @ ₹${entry.rate}/kg</span>
        </div>
        <div>
          <strong>₹${entry.amount.toFixed(2)}</strong>
          <button class="remove-btn" onclick="removeCustomerItem(${idx})" title="Remove">✕</button>
        </div>
      </div>
    `;
  }).join("");

  countEl.textContent = `${customerItems.length} ${customerItems.length === 1 ? "item" : "items"}`;
  totalEl.textContent = `₹${grandTotal.toFixed(2)}`;
}

function setQuickRupees(amount) {
  document.getElementById("budgetAmountInput").value = amount;
  calculateGramsFromRupees();
}

function calculateGramsFromRupees() {
  const itemId = parseInt(document.getElementById("budgetItemSelect").value, 10);
  const rupees = parseFloat(document.getElementById("budgetAmountInput").value);
  const item = items.find(i => i.id === itemId);

  const gramsOutput = document.getElementById("gramsOutput");
  const gramsSubOutput = document.getElementById("gramsSubOutput");
  const addBtn = document.getElementById("addBudgetItemBtn");

  if (!item || isNaN(rupees) || rupees <= 0) {
    gramsOutput.textContent = "0 g";
    gramsSubOutput.textContent = "Enter amount to check weight";
    addBtn.disabled = true;
    return;
  }

  const weightInKg = rupees / item.pricePerKg;
  const grams = Math.round(weightInKg * 1000);

  gramsOutput.textContent = `${grams} g`;
  gramsSubOutput.textContent =
    grams >= 1000
      ? `(${weightInKg.toFixed(2)} kg for ₹${rupees})`
      : `For ₹${rupees} at ₹${item.pricePerKg}/kg`;

  addBtn.disabled = false;
}

function addBudgetItemToBill() {
  const itemId = parseInt(document.getElementById("budgetItemSelect").value, 10);
  const rupees = parseFloat(document.getElementById("budgetAmountInput").value);
  const item = items.find(i => i.id === itemId);

  if (!item || isNaN(rupees) || rupees <= 0) return;

  const weightInKg = rupees / item.pricePerKg;
  const grams = Math.round(weightInKg * 1000);

  customerItems.push({
    name: item.name,
    rate: item.pricePerKg,
    qtyLabel: `${grams} g (for ₹${rupees})`,
    weight: weightInKg,
    amount: rupees
  });

  renderTotal();
  document.getElementById("budgetAmountInput").value = "";
  calculateGramsFromRupees();
}
