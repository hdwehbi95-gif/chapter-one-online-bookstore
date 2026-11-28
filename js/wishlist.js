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
  removeButton.textContent = "Remove " + book.title;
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
      if (books[i].id === wishlistBookIds[j]) {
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

renderWishlist();


