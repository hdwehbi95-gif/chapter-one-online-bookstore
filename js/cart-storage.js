function addToCart(book) {
  const savedCart = localStorage.getItem("chapterOneCart");  // Read the cart saved in this browser.
  let cartItems = [];

  if (savedCart !== null) {
    cartItems = JSON.parse(savedCart);  // Turn the saved text back into a list.
  }

  let bookIsInCart = false;

  for (let i = 0; i < cartItems.length; i++) {
    if (cartItems[i].bookId === book.id) {
      cartItems[i].quantity = cartItems[i].quantity + 1;  // Add one copy to the existing row.
      bookIsInCart = true;
    }
  }

  if (!bookIsInCart) {
    cartItems.push({ bookId: book.id, quantity: 1 });  // Start a new row with one copy.
  }

  localStorage.setItem("chapterOneCart", JSON.stringify(cartItems));  // Save the updated cart as text.
  updateNavCartCount(cartItems);
}

function updateNavCartCount(items) {
  const badge = document.getElementById("nav-cart-count");
  if (badge !== null) {
    let quantity = 0;
    for (let i = 0; i < items.length; i++) {
      quantity = quantity + items[i].quantity;  // Count every copy in the cart.
    }
    badge.textContent = quantity;  // Show the total in the header.
  }
}

const navSavedCart = localStorage.getItem("chapterOneCart");
if (navSavedCart !== null) {
  updateNavCartCount(JSON.parse(navSavedCart));  // Restore the count when the page opens.
}
