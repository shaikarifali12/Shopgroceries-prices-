
// Grocery Items and Rates

const groceries = [

  { id: 1, name: "Kobbari", rate: 240 },
  { id: 2, name: "Chintapandu", rate: 170 },
  { id: 3, name: "Kandipappu", rate: 170 },
  { id: 4, name: "Senagapappu", rate: 120 },
  { id: 5, name: "Minapappu", rate: 140 },
  { id: 6, name: "Pesarapappu", rate: 120 },
  { id: 7, name: "Erra", rate: 45 },
  { id: 8, name: "Thella", rate: 160 },
  { id: 9, name: "Nune Loose", rate: 170 },
  { id: 10, name: "Nune Packet", rate: 150 },
  { id: 11, name: "Aata", rate: 48 },
  { id: 12, name: "Idli Ravva", rate: 45 },
  { id: 13, name: "Upma Ravva", rate: 60 },
  { id: 14, name: "Chakkera", rate: 65 },
  { id: 15, name: "Pappulu", rate: 65 },
  { id: 16, name: "Dhaniyalu", rate: 220 },
  { id: 17, name: "Vithanalu", rate: 180 },
  { id: 18, name: "Bellam", rate: 80 },
  { id: 19, name: "Endu Mirchi", rate: 320 },
  { id: 20, name: "Masoori Biyyam", rate: 80 },
  { id: 21, name: "Jeelakarra Peddadi", rate: 80 },
  { id: 22, name: "Aavalu", rate: 20 },
  { id: 23, name: "Menthulu", rate: 20 }

];

let cart = [];


// Welcome Screen

function showPriceDetails() {

  document.getElementById("welcomeScreen").style.display = "none";

  document.getElementById("shopSection").style.display = "block";

  renderPriceList();

}

function showWelcome() {

  document.getElementById("shopSection").style.display = "none";

  document.getElementById("welcomeScreen").style.display = "block";

}


// Display Price List

function renderPriceList() {

  const tbody = document.getElementById("priceTableBody");

  const query = document.getElementById("searchInput").value
    .trim().toLowerCase();

  const filtered = groceries.filter(item =>
    item.name.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {

    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-message">
          Item not found
        </td>
      </tr>
    `;

    return;

  }

  tbody.innerHTML = filtered.map(item => `

    <tr>

      <td>${item.name}</td>

      <td>₹${item.rate}</td>

      <td>
        <input
          type="number"
          id="kg-${item.id}"
          min="0"
          step="1"
          value="0"
        >
      </td>

      <td>
        <input
          type="number"
          id="grams-${item.id}"
          min="0"
          max="999"
          step="1"
          value="0"
        >
      </td>

      <td>
        <button
          class="btn-add"
          onclick="addToCart(${item.id})">
          Add
        </button>
      </td>

    </tr>

  `).join("");

}


// Add Items to Customer Bill

function addToCart(id) {

  const item = groceries.find(g => g.id === id);

  const kg = Number(document.getElementById(`kg-${id}`).value);

  const grams = Number(document.getElementById(`grams-${id}`).value);

  if (
    !Number.isInteger(kg) ||
    !Number.isInteger(grams) ||
    kg < 0 ||
    grams < 0 ||
    grams > 999
  ) {

    alert("Please enter valid KG and Grams.");

    return;

  }

  const totalGrams = kg * 1000 + grams;

  if (totalGrams <= 0) {

    alert("Please enter a quantity.");

    return;

  }

  const existing = cart.find(c => c.id === id);

  if (existing) {

    existing.totalGrams += totalGrams;

  } else {

    cart.push({
      ...item,
      totalGrams: totalGrams
    });

  }

  renderTotal();

  document.getElementById(`kg-${id}`).value = 0;

  document.getElementById(`grams-${id}`).value = 0;

}


// Display Customer Bill

function renderTotal() {

  const tbody = document.getElementById("cartBody");

  let total = 0;

  if (cart.length === 0) {

    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-message">
          No items added yet.
        </td>
      </tr>
    `;

  } else {

    tbody.innerHTML = cart.map((item, index) => {

      const kg = Math.floor(item.totalGrams / 1000);

      const grams = item.totalGrams % 1000;

      const subtotal = item.rate * item.totalGrams / 1000;

      total += subtotal;

      return `

        <tr>

          <td>${item.name}</td>

          <td>${kg}</td>

          <td>${grams} g</td>

          <td>₹${subtotal.toFixed(2)}</td>

          <td>
            <button
              class="btn-remove"
              onclick="removeItem(${index})">
              X
            </button>
          </td>

        </tr>

      `;

    }).join("");

  }

  document.getElementById("grandTotal").textContent =
    `₹${total.toFixed(2)}`;

}


// Remove Individual Item

function removeItem(index) {

  cart.splice(index, 1);

  renderTotal();

}


// Clear Customer Bill

function clearCart() {

  if (cart.length === 0) {

    alert("Bill is already empty.");

    return;

  }

  if (confirm("Start a new customer bill?")) {

    cart = [];

    renderTotal();

  }

}


// Checkout

function checkout() {

  if (cart.length === 0) {

    alert("Please add items first.");

    return;

  }

  let total = 0;

  let receipt = "";

  cart.forEach(item => {

    const kg = Math.floor(item.totalGrams / 1000);

    const grams = item.totalGrams % 1000;

    const subtotal = item.rate * item.totalGrams / 1000;

    total += subtotal;

    receipt +=
      `${item.name}: ${kg} KG ${grams} Grams = ₹${subtotal.toFixed(2)}\n`;

  });

  document.getElementById("modalSummary").textContent =
    receipt + `\nGrand Total: ₹${total.toFixed(2)}`;

  document.getElementById("modalSummary").style.whiteSpace = "pre-line";

  document.getElementById("receiptModal").style.display = "flex";

}


// Close Receipt

function closeModal() {

  document.getElementById("receiptModal").style.display = "none";

}


// Close Modal Outside Click

document.getElementById("receiptModal").addEventListener("click", function(event) {

  if (event.target === this) {

    closeModal();

  }

});


// Initial Bill

renderTotal();
