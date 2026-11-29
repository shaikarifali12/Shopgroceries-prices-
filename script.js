// Grocery Shop Items and Prices
const items = [
  { id: 1, name: "Coconut", pricePerKg: 240, keywords: "kobbari kobari kobbari kaya" },
  { id: 2, name: "Tamarind", pricePerKg: 170, keywords: "chintapandu chinthapandu chinta pandu" },
  { id: 3, name: "Toor Dal", pricePerKg: 160, keywords: "kandi pappu kandipappu kandulu" },
  { id: 4, name: "Chana Dal", pricePerKg: 120, keywords: "sanaga pappu sanagapappu senaga" },
  { id: 5, name: "Urad Dal", pricePerKg: 150, keywords: "minapa pappu minapappu minamulu" },
  { id: 6, name: "Moong Dal", pricePerKg: 120, keywords: "pesara pappu pesarapappu pesalu" },
  { id: 7, name: "Red Item", pricePerKg: 45, keywords: "erra yerra red" },
  { id: 8, name: "White Item", pricePerKg: 160, keywords: "thella tella white" },
  { id: 9, name: "Loose Oil", pricePerKg: 170, keywords: "nune noone loose oil" },
  { id: 10, name: "Oil Packet", pricePerKg: 150, keywords: "nune noone packet oil" },
  { id: 11, name: "Atta", pricePerKg: 48, keywords: "aata atta godhuma pindi" },
  { id: 12, name: "Idli Rava", pricePerKg: 45, keywords: "idli ravva rava" },
  { id: 13, name: "Upma Rava", pricePerKg: 60, keywords: "upma ravva rava bombay rava" },
  { id: 14, name: "Sugar", pricePerKg: 65, keywords: "chakkera chekkera panchadara sugar" },
  { id: 15, name: "Peanuts", pricePerKg: 130, keywords: "pappulu verusenaga palli groundnuts" },
  { id: 16, name: "Coriander Seeds", pricePerKg: 220, keywords: "dhaniyalu daniyalu" },
  { id: 17, name: "Seeds", pricePerKg: 180, keywords: "vithanalu vittanalu nuvvulu" },
  { id: 18, name: "Jaggery", pricePerKg: 80, keywords: "bellam" },
  { id: 19, name: "Dry Red Chilli", pricePerKg: 320, keywords: "endumirchi endu mirchi mirapakayalu" },
  { id: 20, name: "Masoori Rice", pricePerKg: 80, keywords: "masoori biyyam biyam sona masoori" },
  { id: 21, name: "Cumin", pricePerKg: 20, keywords: "jeelakarra jilakarra peddadi jeera" },
  { id: 22, name: "Mustard", pricePerKg: 20, keywords: "aavalu avalu" },
  { id: 23, name: "Fenugreek", pricePerKg: 20, keywords: "menthulu mentulu" },
  { id: 24, name: "Soap 3-Pack", pricePerKg: 120, keywords: "sabbu sabbulu soap" },
  { id: 25, name: "Onions", pricePerKg: 15, keywords: "ullipayalu ullipaya ulli erragadda" },
  { id: 26, name: "Potatoes", pricePerKg: 15, keywords: "bangaladumpalu bangala dumpa aalu" }
];

// Customer Details
let customerItems = [];
let currentItem = null;
let selectedWeight = 1;
let selectedLabel = "1 kg";

// HTML Elements
const itemsGrid = document.getElementById("itemsGrid");

// Welcome Page
function showPriceDetails() {
  document.getElementById("welcomeScreen").style.display = "none";
  document.getElementById("shopSection").style.display = "block";
}

function showWelcomeScreen() {
  document.getElementById("shopSection").style.display = "none";
  document.getElementById("welcomeScreen").style.display = "block";
}

// Display Items
function renderItems(listToRender) {
  itemsGrid.innerHTML = "";

  if (listToRender.length === 0) {
    itemsGrid.innerHTML =
      '<div class="no-results">No matching item found.</div>';
    return;
  }

  listToRender.forEach(item => {
    const box = document.createElement("div");
    box.className = "item-box";

    const name = document.createElement("div");
    name.className = "item-name";
    name.textContent = item.name;

    const button = document.createElement("button");
    button.className = "price-btn";
    button.textContent = `₹${item.pricePerKg} / kg`;
    button.onclick = () => openQtyModal(item.id);

    box.appendChild(name);
    box.appendChild(button);
    itemsGrid.appendChild(box);
  });
}

// Search Items
function filterItems() {
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("searchClearBtn");

  const query = searchInput.value.trim().toLowerCase();

  clearBtn.style.display = query ? "block" : "none";

  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(query) ||
    item.keywords.toLowerCase().includes(query)
  );

  renderItems(filtered);
}

// Clear Search
function clearSearch() {
  const searchInput = document.getElementById("searchInput");

  searchInput.value = "";

  document.getElementById("searchClearBtn").style.display = "none";

  renderItems(items);

  searchInput.focus();
}

// Initial Display
renderItems(items);

// Open Quantity Modal
function openQtyModal(itemId) {
  currentItem = items.find(item => item.id === itemId);

  document.getElementById("modalItemName").textContent =
    currentItem.name;

  document.getElementById("modalItemRate").textContent =
    `Rate: ₹${currentItem.pricePerKg} per kg`;

  document.getElementById("customKg").value = "";

  selectPreset(1, "1 kg", document.getElementById("btn1kg"));

  document.getElementById("qtyModal").style.display = "flex";
}

// Close Modal
function closeModal() {
  document.getElementById("qtyModal").style.display = "none";
}

// Select Preset Quantity
function selectPreset(weight, label, btnElement) {
  selectedWeight = weight;
  selectedLabel = label;

  document.getElementById("customKg").value = "";

  document.querySelectorAll(".qty-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  if (btnElement) {
    btnElement.classList.add("active");
  }

  updateModalPreview();
}

// Custom Quantity
function selectCustom(value) {
  document.querySelectorAll(".qty-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  const weight = parseFloat(value);

  if (!isNaN(weight) && weight > 0) {
    selectedWeight = weight;
    selectedLabel = `${weight} kg`;
  } else {
    selectedWeight = 0;
    selectedLabel = "0 kg";
  }

  updateModalPreview();
}

// Calculate Item Amount
function updateModalPreview() {
  if (!currentItem) return;

  const amount = currentItem.pricePerKg * selectedWeight;

  document.getElementById("itemCalcPreview").textContent =
    `Item Amount (${selectedLabel}): ₹${amount.toFixed(2)}`;
}

// Confirm Item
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

  currentItem = null;

  if (anythingElse) {
    document.getElementById("searchInput").focus();
  }
}

// Display Customer Bill
function renderTotal() {
  const customerList = document.getElementById("customerList");
  const grandTotal = document.getElementById("grandTotal");
  const itemCount = document.getElementById("itemCount");

  customerList.innerHTML = "";

  if (customerItems.length === 0) {
    customerList.innerHTML =
      '<p class="empty-msg">No items added yet.<br>Click any item price button to start.</p>';
  } else {
    customerItems.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "taken-row";

      const info = document.createElement("div");
      info.className = "taken-row-info";

      const name = document.createElement("strong");
      name.textContent = item.name;

      const details = document.createElement("span");
      details.textContent =
        `${item.qtyLabel} × ₹${item.rate}/kg`;

      const amount = document.createElement("strong");
      amount.textContent = `₹${item.amount.toFixed(2)}`;

      info.appendChild(name);
      info.appendChild(details);
      info.appendChild(amount);

      const removeButton = document.createElement("button");
      removeButton.className = "remove-btn";
      removeButton.textContent = "X";
      removeButton.onclick = () => removeItem(index);

      row.appendChild(info);
      row.appendChild(removeButton);

      customerList.appendChild(row);
    });
  }

  const total = customerItems.reduce(
    (sum, item) => sum + item.amount, 0
  );

  grandTotal.textContent = `₹${total.toFixed(2)}`;

  itemCount.textContent =
    `${customerItems.length} items`;
}

// Remove Item
function removeItem(index) {
  customerItems.splice(index, 1);
  renderTotal();
}

// Reset for Next Customer
function resetCustomer() {
  if (customerItems.length === 0) {
    alert("No items to reset.");
    return;
  }

  const confirmReset = confirm(
    "Are you sure you want to start a new customer?"
  );

  if (confirmReset) {
    customerItems = [];
    renderTotal();
  }
}
