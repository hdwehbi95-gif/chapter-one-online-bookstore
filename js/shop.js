const wishlistStorageKey = "chapterOneWishlist";
let wishlistBookIds = readWishlist();
let wishlistMessageTimer;

function readWishlist() {
  const savedWishlist = localStorage.getItem(wishlistStorageKey);

  if (savedWishlist === null) {
    return [];
  }

  return JSON.parse(savedWishlist);
}

function isBookSaved(bookId) {
  for (let i = 0; i < wishlistBookIds.length; i++) {
    if (wishlistBookIds[i] === bookId) {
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
  if (isBookSaved(book.id)) {
    wishlistButton.textContent = "Remove from wishlist";
  } else {
    wishlistButton.textContent = "Add to wishlist";
  }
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
    if (wishlistBookIds[i] === bookId) {
      bookIsSaved = true;
    } else {
      updatedWishlist.push(wishlistBookIds[i]);
    }
  }

  if (!bookIsSaved) {
    updatedWishlist.push(bookId);
  }

  localStorage.setItem(wishlistStorageKey, JSON.stringify(updatedWishlist));
  wishlistBookIds = updatedWishlist;
  const feedback = document.getElementById("wishlist-feedback");
  let bookTitle = "";

  for (let i = 0; i < books.length; i++) {
    if (books[i].id === bookId) {
      bookTitle = books[i].title;
    }
  }

  renderBooks(books);

  if (bookIsSaved) {
    feedback.textContent = bookTitle + " removed from your wishlist.";
  } else {
    feedback.textContent = bookTitle + " added to your wishlist.";
  }

  const feedbackMessage = feedback.textContent;
  setTimeout(function () {
    if (feedback.textContent === feedbackMessage) {
      feedback.textContent = "";
    }
  }, 2000);
}

renderBooks(books);


