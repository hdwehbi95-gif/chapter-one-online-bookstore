const checkoutStorageKey = "chapterOneCart";
const savedCheckoutCart = localStorage.getItem(checkoutStorageKey);
let checkoutCartItems = [];

if (savedCheckoutCart !== null) {
  checkoutCartItems = JSON.parse(savedCheckoutCart);
}

function findCheckoutBook(bookId) {
  for (let i = 0; i < books.length; i++) {
    if (books[i].id === bookId) {
      return books[i];
    }
  }

  return null;
}

function renderCheckoutSummary() {
  const itemsContainer = document.getElementById("checkout-items");
  const totalMessage = document.getElementById("checkout-total");
  const checkoutLayout = document.getElementById("checkout-layout");
  const emptyMessage = document.getElementById("checkout-empty");
  let total = 0;
  let itemCount = 0;

  itemsContainer.innerHTML = "";

  for (let i = 0; i < checkoutCartItems.length; i++) {
    const cartItem = checkoutCartItems[i];
    const book = findCheckoutBook(cartItem.bookId);

    if (book !== null) {
      const item = document.createElement("div");
      item.className = "checkout-item";

      const details = document.createElement("div");
      const title = document.createElement("p");
      title.className = "checkout-item-name";
      title.textContent = book.title;

      const quantity = document.createElement("p");
      quantity.className = "checkout-item-detail";
      quantity.textContent = "Quantity: " + cartItem.quantity;

      const subtotal = document.createElement("strong");
      const itemTotal = book.priceValue * cartItem.quantity;
      subtotal.textContent = "$" + itemTotal + ".00";

      details.append(title, quantity);
      item.append(details, subtotal);
      itemsContainer.appendChild(item);

      total = total + itemTotal;
      itemCount = itemCount + cartItem.quantity;
    }
  }

  totalMessage.textContent = "$" + total + ".00";

  if (itemCount === 0) {
    checkoutLayout.hidden = true;
    emptyMessage.hidden = false;
  } else {
    checkoutLayout.hidden = false;
    emptyMessage.hidden = true;
  }
}

function placeOrder(event) {
  event.preventDefault();
  document.getElementById("checkout-message").textContent = "This bookstore demo does not process payments.";
}

document.getElementById("checkout-form").addEventListener("submit", placeOrder);

// Wait for the JSON catalogue before turning saved cart IDs into titles and totals.
async function loadCheckout() {
  const loaded = await loadBooks();
  if (!loaded) {
    return;
  }

  renderCheckoutSummary();
}

loadCheckout();
