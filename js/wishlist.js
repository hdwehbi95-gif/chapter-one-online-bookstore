const wishlistStorageKey = "chapterOneWishlist";
let wishlistBookIds = readWishlist();

function readWishlist() {
  try {
    const savedWishlist = localStorage.getItem(wishlistStorageKey);
    const parsedWishlist = savedWishlist ? JSON.parse(savedWishlist) : [];

    if (Array.isArray(parsedWishlist)) {
      return parsedWishlist;
    }
  } catch (error) {
    return [];
  }

  return [];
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
  removeButton.addEventListener("click", function () {
    removeWishlistBook(book.id);
  });

  info.append(category, title, author, removeButton);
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
      if (String(books[i].id) === String(wishlistBookIds[j])) {
        savedBooks.push(books[i]);
        break;
      }
    }
  }

  booksContainer.innerHTML = "";
  emptyMessage.hidden = savedBooks.length !== 0;

  for (let i = 0; i < savedBooks.length; i++) {
    booksContainer.appendChild(createWishlistCard(savedBooks[i]));
  }

  statusMessage.textContent = savedBooks.length === 1
    ? "1 book saved."
    : savedBooks.length + " books saved.";
}

function removeWishlistBook(bookId) {
  let updatedWishlist = [];

  for (let i = 0; i < wishlistBookIds.length; i++) {
    if (String(wishlistBookIds[i]) !== String(bookId)) {
      updatedWishlist.push(wishlistBookIds[i]);
    }
  }

  wishlistBookIds = updatedWishlist;

  try {
    localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlistBookIds));
    renderWishlist();
  } catch (error) {
    document.getElementById("wishlist-status").textContent =
      "The book was removed for now, but your browser could not save this change.";
    renderWishlist();
  }
}

renderWishlist();
