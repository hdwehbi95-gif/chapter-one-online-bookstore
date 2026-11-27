const wishlistStorageKey = "chapterOneWishlist";
let wishlistBookIds = readWishlist();

function readWishlist() {
  try {
    const savedWishlist = localStorage.getItem(wishlistStorageKey);
    const parsedWishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
    return Array.isArray(parsedWishlist) ? parsedWishlist : [];
  } catch (error) {
    return [];
  }
}

function saveWishlist() {
  try {
    localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlistBookIds));
    return true;
  } catch (error) {
    return false;
  }
}

function createWishlistCard(book) {
  const card = document.createElement("article");
  card.className = "wishlist-card";

  const cover = document.createElement("div");
  cover.className = "wishlist-cover";
  cover.textContent = book.title;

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

  const removeButton = document.createElement("button");
  removeButton.className = "wishlist-remove";
  removeButton.type = "button";
  removeButton.textContent = "Remove from wishlist";
  removeButton.setAttribute("aria-label", "Remove " + book.title + " from wishlist");
  removeButton.dataset.bookId = book.id;
  removeButton.addEventListener("click", removeWishlistBook);

  info.append(category, title, author, removeButton);
  card.append(cover, info);
  return card;
}

function renderWishlist() {
  const booksContainer = document.getElementById("wishlist-books");
  const emptyMessage = document.getElementById("wishlist-empty");
  const statusMessage = document.getElementById("wishlist-status");
  const savedBooks = books.filter(function (book) {
    return wishlistBookIds.some(function (id) {
      return String(id) === String(book.id);
    });
  });

  booksContainer.innerHTML = "";
  emptyMessage.hidden = savedBooks.length > 0;

  for (let i = 0; i < savedBooks.length; i++) {
    booksContainer.appendChild(createWishlistCard(savedBooks[i]));
  }

  statusMessage.textContent = savedBooks.length === 1
    ? "1 book saved."
    : savedBooks.length + " books saved.";
}

function removeWishlistBook(event) {
  const bookId = event.currentTarget.dataset.bookId;
  wishlistBookIds = wishlistBookIds.filter(function (id) {
    return String(id) !== String(bookId);
  });

  const wasSaved = saveWishlist();
  renderWishlist();

  if (!wasSaved) {
    document.getElementById("wishlist-status").textContent =
      "The book was removed for now, but your browser could not save this change.";
  }
}

renderWishlist();
