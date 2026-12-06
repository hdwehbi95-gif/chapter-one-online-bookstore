let wishlistMessageTimer;

function createBookDetailsLink(bookId) {
  const link = document.createElement("a");
  link.href = "book-details.html?v=shop-details";
  link.addEventListener("click", function () {
    sessionStorage.setItem("chapterOneSelectedBook", JSON.stringify(bookId));  // Tell Book Details which book to show.
  });
  return link;
}

function createBookCard(book) {  // Build one shop card from the book data.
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

  const wishlistButton = document.createElement("button");
  wishlistButton.type = "button";
  updateWishlistHeart(wishlistButton, book, isBookSaved(book.id));  // Show the right heart when the card opens.
  wishlistButton.addEventListener("click", function () {
    toggleWishlist(book, wishlistButton);
  });

  const cartButton = document.createElement("button");
  cartButton.className = "wishlist-toggle cart-toggle";
  cartButton.type = "button";
  cartButton.textContent = "Add to cart";
  cartButton.addEventListener("click", function () {
    addToCart(book);  // Add one copy using the shared cart code.
    document.getElementById("cart-feedback").textContent = book.title + " added to cart.";
  });

  const actions = document.createElement("div");
  actions.className = "shop-card-actions";
  actions.appendChild(cartButton);
  info.append(category, title, author, price, actions);
  card.append(cover, wishlistButton, info);
  return card;
}

function renderBooks(bookList) {
  const container = document.getElementById("booksContainer");
  container.innerHTML = "";  // Clear old results before showing new ones.

  for (let i = 0; i < bookList.length; i++) {
    container.appendChild(createBookCard(bookList[i]));
  }
}

function toggleWishlist(book, button) {
  const saved = toggleBookWishlist(book, button);  // Save or remove the book and update its heart.
  const feedback = document.getElementById("wishlist-feedback");

  if (!saved) {
    feedback.textContent = book.title + " removed from your wishlist.";
  } else {
    feedback.textContent = book.title + " added to your wishlist.";
  }

  const feedbackMessage = feedback.textContent;
  setTimeout(function () {
    if (feedback.textContent === feedbackMessage) {  // Clear only the message this timer started with.
      feedback.textContent = "";
    }
  }, 2000);
}


const searchInput = document.getElementById("book-search");
const genreSelect = document.getElementById("book-genre");
const sortSelect = document.getElementById("book-sort");
const resultsMessage = document.getElementById("shop-results");

function sortByTitle(bookList, sortOrder) {
  if (sortOrder === "") {  // Keep the original order by default.
    return;
  }

  for (let i = 0; i < bookList.length - 1; i++) {
    for (let j = 0; j < bookList.length - 1 - i; j++) {
      const firstTitle = bookList[j].title.toLowerCase();
      const secondTitle = bookList[j + 1].title.toLowerCase();

      if ((sortOrder === "title-asc" && firstTitle > secondTitle) ||
          (sortOrder === "title-desc" && firstTitle < secondTitle)) {
        const firstBook = bookList[j];  // Keep the first book while swapping the pair.
        bookList[j] = bookList[j + 1];
        bookList[j + 1] = firstBook;
      }
    }
  }
}

function updateCatalogue() {
  const searchText = searchInput.value.trim().toLowerCase();  // Ignore extra spaces and letter case.
  const selectedGenre = genreSelect.value;
  const matchingBooks = [];

  for (let i = 0; i < books.length; i++) {
    const book = books[i];
    const titleMatches = book.title.toLowerCase().indexOf(searchText) !== -1;
    const authorMatches = book.author.toLowerCase().indexOf(searchText) !== -1;
    const genreMatches = selectedGenre === "" || book.category === selectedGenre;  // Allow any genre if none is selected.

    if ((titleMatches || authorMatches) && genreMatches) {  // Keep books that pass both filters.
      matchingBooks.push(book);
    }
  }

  sortByTitle(matchingBooks, sortSelect.value);  // Sort only the books that matched.
  renderBooks(matchingBooks);

  if (selectedGenre !== "") {  // Include the selected genre in the count.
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

async function loadShopCatalogue() {
  const loaded = await loadBooks();  // Wait for book data before filtering.
  if (!loaded) {
    return;
  }

  const headerSearchText = sessionStorage.getItem("chapterOneSearch");
  if (headerSearchText !== null) {
    searchInput.value = headerSearchText;  // Use the search from the previous page.
    sessionStorage.setItem("chapterOneSearch", "");  // Clear it so a later visit starts fresh.
  }

  if (searchInput.value.trim() !== "") {
    openHeaderSearch();
  }

  searchInput.addEventListener("input", updateCatalogue);
  genreSelect.addEventListener("change", updateCatalogue);
  sortSelect.addEventListener("change", updateCatalogue);
  updateCatalogue();
}

document.getElementById("header-search-form").addEventListener("submit", function (event) {
  if (event.defaultPrevented) {
    return;  // The header already blocked an empty search.
  }

  event.preventDefault();  // Stay on Shop when Search is submitted.
  updateCatalogue();
});

loadShopCatalogue();
