const cartStorageKey = "chapterOneCart";
const savedCart = localStorage.getItem(cartStorageKey);
let cartItems = [];

if (savedCart !== null) {
  cartItems = JSON.parse(savedCart);
}

function saveCart() {
  localStorage.setItem(cartStorageKey, JSON.stringify(cartItems));
  updateNavCartCount(cartItems);
}

function findBook(bookId) {
  for (let i = 0; i < books.length; i++) {
    if (books[i].id === bookId) {
      return books[i];
    }
  }

  return null;
}

function getBookPrice(book) {
  return book.priceValue;
}

function createCartItem(book, cartItem) {
  const item = document.createElement("article");
  item.className = "cart-item";

  const cover = document.createElement("div");
  cover.className = "cart-cover";
  showBookCover(cover, book);

  const details = document.createElement("div");
  details.className = "cart-item-details";

  const category = document.createElement("p");
  category.className = "book-category";
  category.textContent = book.category;

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.className = "cart-author";
  author.textContent = "By " + book.author;

  const price = document.createElement("p");
  price.className = "cart-price";
  price.textContent = book.price + " each";

  const controls = document.createElement("div");
  controls.className = "cart-item-controls";

  // Keep minus, the current quantity and plus in one group. The subtotal and Remove button sit below it.
  const quantityControl = document.createElement("div");
  quantityControl.className = "cart-quantity-control";

  const decreaseButton = document.createElement("button");
  decreaseButton.className = "cart-quantity-button";
  decreaseButton.type = "button";
  decreaseButton.textContent = "−";
  decreaseButton.title = "Decrease quantity for " + book.title;
  decreaseButton.addEventListener("click", function () {
    changeQuantity(book.id, -1);
  });

  const quantity = document.createElement("span");
  quantity.className = "cart-quantity";
  quantity.textContent = cartItem.quantity;

  const increaseButton = document.createElement("button");
  increaseButton.className = "cart-quantity-button";
  increaseButton.type = "button";
  increaseButton.textContent = "+";
  increaseButton.title = "Increase quantity for " + book.title;
  increaseButton.addEventListener("click", function () {
    changeQuantity(book.id, 1);
  });

  const removeButton = document.createElement("button");
  removeButton.className = "cart-remove-button";
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.title = "Remove " + book.title + " from cart";
  removeButton.addEventListener("click", function () {
    removeCartItem(book.id);
  });

  const subtotal = document.createElement("p");
  subtotal.className = "cart-subtotal";
  subtotal.textContent = "Subtotal: $" + getBookPrice(book) * cartItem.quantity + ".00";

  details.append(category, title, author, price);
  quantityControl.append(decreaseButton, quantity, increaseButton);
  controls.append(quantityControl, subtotal, removeButton);
  item.append(cover, details, controls);
  return item;
}

function renderCart() {
  const itemsContainer = document.getElementById("cart-items");
  const emptyMessage = document.getElementById("cart-empty");
  const summary = document.getElementById("cart-summary");
  const itemCount = document.getElementById("cart-count");
  const totalMessage = document.getElementById("cart-total");
  let total = 0;
  let quantityTotal = 0;

  itemsContainer.innerHTML = "";

  for (let i = 0; i < cartItems.length; i++) {
    const book = findBook(cartItems[i].bookId);

    if (book !== null) {
      itemsContainer.appendChild(createCartItem(book, cartItems[i]));
      total = total + getBookPrice(book) * cartItems[i].quantity;
      quantityTotal = quantityTotal + cartItems[i].quantity;
    }
  }

  // Show the empty state when no copies remain. The summary and Checkout link are only useful when there are books.
  emptyMessage.hidden = quantityTotal !== 0;
  summary.hidden = quantityTotal === 0;

  if (quantityTotal === 1) {
    itemCount.textContent = "1 item";
  } else {
    itemCount.textContent = quantityTotal + " items";
  }

  totalMessage.textContent = "$" + total + ".00";
}

function changeQuantity(bookId, amount) {
  for (let i = 0; i < cartItems.length; i++) {
    if (cartItems[i].bookId === bookId) {
      cartItems[i].quantity = cartItems[i].quantity + amount;

      if (cartItems[i].quantity <= 0) {
        cartItems.splice(i, 1);
      }

      break;
    }
  }

  saveCart();
  renderCart();
}

function removeCartItem(bookId) {
  for (let i = 0; i < cartItems.length; i++) {
    if (cartItems[i].bookId === bookId) {
      cartItems.splice(i, 1);
      break;
    }
  }

  saveCart();
  renderCart();
}

// Wait for the catalogue so the saved cart IDs can be matched to real titles, covers and prices.
async function loadCart() {
  const loaded = await loadBooks();
  if (!loaded) {
    return;
  }

  renderCart();
}

loadCart();
