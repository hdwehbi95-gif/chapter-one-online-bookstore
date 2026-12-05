let wishlistMessageTimer;

// The cover and title use the same link behavior. Session storage tells Book Details which book to show.
function createBookDetailsLink(bookId) {
  const link = document.createElement("a");
  link.href = "book-details.html?v=shop-details";
  link.addEventListener("click", function () {
    sessionStorage.setItem("chapterOneSelectedBook", JSON.stringify(bookId));
  });
  return link;
}

// Build the cover, text, Wishlist heart and cart button from one catalogue record.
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

  const price = document.createElement("p");
  price.className = "book-price";
  price.textContent = book.price;

  // Show the saved state on the heart immediately. Clicking it updates the saved IDs and the current button.
  const wishlistButton = document.createElement("button");
  wishlistButton.type = "button";
  updateWishlistHeart(wishlistButton, book, isBookSaved(book.id));
  wishlistButton.addEventListener("click", function () {
    toggleWishlist(book, wishlistButton);
  });

  // Use the shared cart function so repeated clicks increase the quantity for the same book.
  const cartButton = document.createElement("button");
  cartButton.className = "wishlist-toggle cart-toggle";
  cartButton.type = "button";
  cartButton.textContent = "Add to cart";
  cartButton.addEventListener("click", function () {
    addToCart(book);
    document.getElementById("cart-feedback").textContent = book.title + " added to cart.";
  });

  const actions = document.createElement("div");
  actions.className = "shop-card-actions";
  actions.appendChild(cartButton);
  info.append(category, title, author, price, actions);
  card.append(cover, wishlistButton, info);
  return card;
}

// Replace the old cards whenever the search, genre or sort changes so only the current matches appear.
function renderBooks(bookList) {
  const container = document.getElementById("booksContainer");
  container.innerHTML = "";

  for (let i = 0; i < bookList.length; i++) {
    container.appendChild(createBookCard(bookList[i]));
  }
}

// Update the saved book and show brief feedback while keeping the current filters and button focus.
function toggleWishlist(book, button) {
  const saved = toggleBookWishlist(book, button);
  const feedback = document.getElementById("wishlist-feedback");

  if (!saved) {
    feedback.textContent = book.title + " removed from your wishlist.";
  } else {
    feedback.textContent = book.title + " added to your wishlist.";
  }

  // The timer should only clear its own message. A later click might have already replaced it.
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

// Compare neighboring titles and swap them when they are out of order. Only the filtered list is rearranged.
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

// Match the search against title or author, then require the selected genre when one is set.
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

  // Use the final number of matching books for the status text, including the selected genre when applicable.
  if (selectedGenre !== "") {
    if (matchingBooks.length === 1) {
      resultsMessage.textContent = "1 book in " + selectedGenre;
    } else {
      resultsMessage.textContent = matchingBooks.length + " books in " + selectedGenre;
    }
  } else if (matchingBooks.length === 0) {
    resultsMessage.textContent = "No books found. Try another search or genre.";
  } else if (matchingBooks.length === 1) {
    resultsMessage.textContent = "1 book found.";
  } else {
    resultsMessage.textContent = matchingBooks.length + " books found.";
  }
}

// Wait for the catalogue before filtering. Restore a search sent from another page once and then clear the handoff value.
async function loadShopCatalogue() {
  const loaded = await loadBooks();
  if (!loaded) {
    return;
  }

  const headerSearchText = sessionStorage.getItem("chapterOneSearch");
  if (headerSearchText !== null) {
    searchInput.value = headerSearchText;
    sessionStorage.setItem("chapterOneSearch", "");
  }

  if (searchInput.value.trim() !== "") {
    openHeaderSearch();
  }

  searchInput.addEventListener("input", updateCatalogue);
  genreSelect.addEventListener("change", updateCatalogue);
  sortSelect.addEventListener("change", updateCatalogue);
  updateCatalogue();
}

// On Shop, submitting the header form updates the current results instead of opening another copy of the page.
document.getElementById("header-search-form").addEventListener("submit", function (event) {
  event.preventDefault();
  updateCatalogue();
});

loadShopCatalogue();
