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

function createBookDetailsLink(bookId) {
  const link = document.createElement("a");
  link.href = "book-details.html";
  link.addEventListener("click", function () {
    sessionStorage.setItem("chapterOneSelectedBook", JSON.stringify(bookId));
  });
  return link;
}

function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const cover = createBookDetailsLink(book.id);
  cover.className = "book-cover";
  showBookCover(cover, book);

  const info = document.createElement("div");
  info.className = "book-info";

  const category = document.createElement("p");
  category.className = "book-category";
  category.textContent = book.category;

  const title = document.createElement("h3");
  const titleLink = createBookDetailsLink(book.id);
  titleLink.className = "book-details-link";
  titleLink.textContent = book.title;
  title.appendChild(titleLink);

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

  const cartButton = document.createElement("button");
  cartButton.className = "wishlist-toggle cart-toggle";
  cartButton.type = "button";
  cartButton.textContent = "Add to cart";
  cartButton.addEventListener("click", function () {
    addToCart(book);
  });

  const actions = document.createElement("div");
  actions.className = "shop-card-actions";
  actions.append(wishlistButton, cartButton);
  info.append(category, title, author, actions);
  card.append(cover, info);
  return card;
}

function addToCart(book) {
  const savedCart = localStorage.getItem("chapterOneCart");
  let cartItems = [];

  if (savedCart !== null) {
    cartItems = JSON.parse(savedCart);
  }

  let bookIsInCart = false;

  for (let i = 0; i < cartItems.length; i++) {
    if (cartItems[i].bookId === book.id) {
      cartItems[i].quantity = cartItems[i].quantity + 1;
      bookIsInCart = true;
    }
  }

  if (!bookIsInCart) {
    cartItems.push({ bookId: book.id, quantity: 1 });
  }

  localStorage.setItem("chapterOneCart", JSON.stringify(cartItems));
  document.getElementById("cart-feedback").textContent = book.title + " added to cart.";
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

  updateCatalogue();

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


const searchInput = document.getElementById("book-search");
const genreSelect = document.getElementById("book-genre");
const sortSelect = document.getElementById("book-sort");
const resultsMessage = document.getElementById("shop-results");

function sortByTitle(bookList, sortOrder) {
  if (sortOrder === "") {
    return;
  }

  for (let i = 0; i < bookList.length - 1; i++) {
    for (let j = 0; j < bookList.length - 1 - i; j++) {
      const firstTitle = bookList[j].title.toLowerCase();
      const secondTitle = bookList[j + 1].title.toLowerCase();

      if ((sortOrder === "title-asc" && firstTitle > secondTitle) ||
          (sortOrder === "title-desc" && firstTitle < secondTitle)) {
        const firstBook = bookList[j];
        bookList[j] = bookList[j + 1];
        bookList[j + 1] = firstBook;
      }
    }
  }
}

function updateCatalogue() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreSelect.value;
  const matchingBooks = [];

  for (let i = 0; i < books.length; i++) {
    const book = books[i];
    const titleMatches = book.title.toLowerCase().indexOf(searchText) !== -1;
    const authorMatches = book.author.toLowerCase().indexOf(searchText) !== -1;
    const genreMatches = selectedGenre === "" || book.category === selectedGenre;

    if ((titleMatches || authorMatches) && genreMatches) {
      matchingBooks.push(book);
    }
  }

  sortByTitle(matchingBooks, sortSelect.value);
  renderBooks(matchingBooks);

  if (matchingBooks.length === 0) {
    resultsMessage.textContent = "No books found. Try another search or genre.";
  } else if (matchingBooks.length === 1) {
    resultsMessage.textContent = "1 book found.";
  } else {
    resultsMessage.textContent = matchingBooks.length + " books found.";
  }
}

searchInput.addEventListener("input", updateCatalogue);
genreSelect.addEventListener("change", updateCatalogue);
sortSelect.addEventListener("change", updateCatalogue);
updateCatalogue();
