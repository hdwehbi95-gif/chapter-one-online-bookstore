const wishlistStorageKey = "chapterOneWishlist";
let wishlistBookIds = readWishlist();

function readWishlist() {
  const savedWishlist = localStorage.getItem(wishlistStorageKey);

  if (savedWishlist === null) {
    return [];
  }

  return JSON.parse(savedWishlist);
}

function createWishlistCard(book) {
  const card = document.createElement("article");
  card.className = "wishlist-card";

  const cover = document.createElement("div");
  cover.className = "wishlist-cover";
  showBookCover(cover, book);

  const info = document.createElement("div");
  info.className = "wishlist-info";

  const category = document.createElement("p");
  category.className = "book-category";
  category.textContent = book.category || "Book";

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.className = "wishlist-author";
  author.textContent = "by " + book.author;

  const price = document.createElement("p");
  price.className = "book-price";
  price.textContent = book.price;

  const removeButton = document.createElement("button");
  removeButton.className = "wishlist-remove";
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    removeWishlistBook(book.id);
  });

  // Add the book to Cart first, then remove it from Wishlist and show a confirmation.
  const moveButton = document.createElement("button");
  moveButton.className = "button";
  moveButton.type = "button";
  moveButton.textContent = "Move to Cart";
  moveButton.addEventListener("click", function () {
    addToCart(book);
    removeWishlistBook(book.id);
    document.getElementById("wishlist-status").textContent = book.title + " moved to cart.";
  });

  const actions = document.createElement("div");
  actions.className = "wishlist-actions";
  actions.append(moveButton, removeButton);
  info.append(category, title, author, price, actions);
  card.append(cover, info);
  return card;
}

function renderWishlist() {
  const booksContainer = document.getElementById("wishlist-books");
  const emptyMessage = document.getElementById("wishlist-empty");
  const statusMessage = document.getElementById("wishlist-status");
  let savedBooks = [];

  for (let i = 0; i < books.length; i++) {
    for (let j = 0; j < wishlistBookIds.length; j++) {
      if (books[i].id === wishlistBookIds[j]) {
        savedBooks.push(books[i]);
        break;
      }
    }
  }

  booksContainer.innerHTML = "";
  emptyMessage.hidden = savedBooks.length !== 0;
  document.getElementById("wishlist-browse").hidden = savedBooks.length === 0;

  for (let i = 0; i < savedBooks.length; i++) {
    booksContainer.appendChild(createWishlistCard(savedBooks[i]));
  }

  if (savedBooks.length === 1) {
    statusMessage.textContent = "1 book saved.";
  } else {
    statusMessage.textContent = savedBooks.length + " books saved.";
  }
}

function removeWishlistBook(bookId) {
  for (let i = 0; i < wishlistBookIds.length; i++) {
    if (wishlistBookIds[i] === bookId) {
      wishlistBookIds.splice(i, 1);
      break;
    }
  }

  localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlistBookIds));
  renderWishlist();
}

// Load the catalogue first so saved IDs can be rendered as full book cards.
async function loadWishlist() {
  const loaded = await loadBooks();
  if (!loaded) {
    return;
  }

  renderWishlist();
}

loadWishlist();
