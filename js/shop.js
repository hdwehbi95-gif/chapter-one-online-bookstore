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

function isBookSaved(bookId) {
  for (let i = 0; i < wishlistBookIds.length; i++) {
    if (String(wishlistBookIds[i]) === String(bookId)) {
      return true;
    }
  }

  return false;
}

function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const cover = document.createElement("div");
  cover.className = "book-cover";
  cover.textContent = book.title;

  const info = document.createElement("div");
  info.className = "book-info";

  const category = document.createElement("p");
  category.className = "book-category";
  category.textContent = book.category;

  const title = document.createElement("h3");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author;

  const wishlistButton = document.createElement("button");
  wishlistButton.className = "wishlist-toggle";
  wishlistButton.type = "button";
  wishlistButton.textContent = isBookSaved(book.id)
    ? "Remove from wishlist"
    : "Add to wishlist";
  wishlistButton.setAttribute("aria-label", wishlistButton.textContent + ": " + book.title);
  wishlistButton.addEventListener("click", function () {
    toggleWishlist(book.id);
  });

  info.append(category, title, author, wishlistButton);
  card.append(cover, info);
  return card;
}

function renderBooks(bookList) {
  const container = document.getElementById("booksContainer");
  container.innerHTML = "";

  for (let i = 0; i < bookList.length; i++) {
    container.appendChild(createBookCard(bookList[i]));
  }
}

function toggleWishlist(bookId) {
  let updatedWishlist = [];
  let bookIsSaved = false;

  for (let i = 0; i < wishlistBookIds.length; i++) {
    if (String(wishlistBookIds[i]) === String(bookId)) {
      bookIsSaved = true;
    } else {
      updatedWishlist.push(wishlistBookIds[i]);
    }
  }

  if (!bookIsSaved) {
    updatedWishlist.push(bookId);
  }

  wishlistBookIds = updatedWishlist;

  const feedback = document.getElementById("wishlist-feedback");

  try {
    localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlistBookIds));
    feedback.textContent = bookIsSaved
      ? "Book removed from your wishlist."
      : "Book added to your wishlist.";
  } catch (error) {
    feedback.textContent = "Your browser could not save the wishlist change.";
  }

  renderBooks(books);
}

renderBooks(books);
