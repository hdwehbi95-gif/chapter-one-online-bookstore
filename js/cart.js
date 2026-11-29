const cartStorageKey = "chapterOneCart";
let cartItems = readCart();

function readCart() {
  const savedCart = localStorage.getItem(cartStorageKey);

  if (savedCart === null) {
    return [];
  }

  return JSON.parse(savedCart);
}

function saveCart() {
  localStorage.setItem(cartStorageKey, JSON.stringify(cartItems));
}

function findBook(bookId) {
  for (let i = 0; i < books.length; i++) {
    if (books[i].id === bookId) {
      return books[i];
    }
  }

  return null;
}

function createCartItem(book, cartItem) {
  const item = document.createElement("article");
  item.className = "cart-item";

  const details = document.createElement("div");
  details.className = "cart-item-details";

  const category = document.createElement("p");
  category.className = "book-category";
  category.textContent = book.category;

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.className = "cart-author";
  author.textContent = "by " + book.author;

  const price = document.createElement("p");
  price.className = "cart-price";
  price.textContent = "Price: $" + book.price;

  const controls = document.createElement("div");
  controls.className = "cart-item-controls";

  const decreaseButton = document.createElement("button");
  decreaseButton.className = "cart-quantity-button";
  decreaseButton.type = "button";
  decreaseButton.textContent = "-";
  decreaseButton.addEventListener("click", function () {
    changeQuantity(book.id, -1);
  });

  const quantity = document.createElement("span");
  quantity.className = "cart-quantity";
  quantity.textContent = "Quantity: " + cartItem.quantity;

  const increaseButton = document.createElement("button");
  increaseButton.className = "cart-quantity-button";
  increaseButton.type = "button";
  increaseButton.textContent = "+";
  increaseButton.addEventListener("click", function () {
    changeQuantity(book.id, 1);
  });

  const removeButton = document.createElement("button");
  removeButton.className = "cart-remove-button";
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    removeCartItem(book.id);
  });

  const subtotal = document.createElement("p");
  subtotal.className = "cart-subtotal";
  subtotal.textContent = "Subtotal: $" + book.price * cartItem.quantity;

  details.append(category, title, author, price);
  controls.append(decreaseButton, quantity, increaseButton, removeButton);
  item.append(details, controls, subtotal);
  return item;
}

function renderCart() {
  const itemsContainer = document.getElementById("cart-items");
  const emptyMessage = document.getElementById("cart-empty");
  const itemCount = document.getElementById("cart-count");
  const totalMessage = document.getElementById("cart-total");
  let total = 0;
  let quantityTotal = 0;

  itemsContainer.innerHTML = "";

  for (let i = 0; i < cartItems.length; i++) {
    const book = findBook(cartItems[i].bookId);

    if (book !== null) {
      itemsContainer.appendChild(createCartItem(book, cartItems[i]));
      total = total + book.price * cartItems[i].quantity;
      quantityTotal = quantityTotal + cartItems[i].quantity;
    }
  }

  if (quantityTotal === 0) {
    emptyMessage.hidden = false;
  } else {
    emptyMessage.hidden = true;
  }

  if (quantityTotal === 1) {
    itemCount.textContent = "1 item";
  } else {
    itemCount.textContent = quantityTotal + " items";
  }

  totalMessage.textContent = "$" + total;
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

renderCart();
