// Read the book ID left by a Home, Shop or related-book link in this browser tab.
const selectedBookValue = sessionStorage.getItem("chapterOneSelectedBook");

// Use a smaller clickable book card for recommendations. Opening it stores that book's ID.
function createRelatedBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";
  const link = document.createElement("a");
  link.href = "book-details.html?v=shop-details";
  link.addEventListener("click", function () {
    sessionStorage.setItem("chapterOneSelectedBook", JSON.stringify(book.id));
  });
  const cover = document.createElement("div");
  cover.className = "book-cover";
  showBookCover(cover, book);
  const info = document.createElement("div");
  info.className = "book-info";
  const title = document.createElement("h3");
  title.textContent = book.title;
  const price = document.createElement("p");
  price.className = "home-book-price";
  price.textContent = book.price;
  const author = document.createElement("p");
  author.textContent = book.author;
  info.append(title, author, price);
  link.append(cover, info);
  card.appendChild(link);
  return card;
}

// Take up to three other books from the same genre first, then fill any remaining spots with other genres.
function showRelatedBooks(selectedBook) {
  const list = document.getElementById("details-related-books");
  const relatedBooks = [];

  // Check the catalogue in its original order. The current book is skipped in both passes.
  for (let i = 0; i < books.length && relatedBooks.length < 3; i++) {
    const book = books[i];
    if (book.id !== selectedBook.id && book.category === selectedBook.category) {
      relatedBooks.push(book);
    }
  }

  for (let i = 0; i < books.length && relatedBooks.length < 3; i++) {
    const book = books[i];
    if (book.id !== selectedBook.id && book.category !== selectedBook.category) {
      relatedBooks.push(book);
    }
  }

  for (let i = 0; i < relatedBooks.length; i++) {
    list.appendChild(createRelatedBookCard(relatedBooks[i]));
  }

  document.getElementById("details-related").hidden = relatedBooks.length === 0;
}

// Wait for the catalogue, find the selected record and fill the page. Leave the default message visible if no book matches.
async function loadBookDetails() {
  const loaded = await loadBooks();
  if (!loaded) {
    return;
  }

  if (selectedBookValue !== null) {
    const selectedBookId = JSON.parse(selectedBookValue);

    for (let i = 0; i < books.length; i++) {
      const book = books[i];

      if (book.id === selectedBookId) {
        showBookCover(document.getElementById("details-cover"), book);
        document.getElementById("details-category").textContent = book.category;
        document.getElementById("details-title").textContent = book.title;
        document.getElementById("details-author").textContent = "By " + book.author;
        document.getElementById("details-price").textContent = book.price;
        document.getElementById("details-description").textContent = book.description;
        // Reuse the Shop heart so both pages read and write the same Wishlist.
        const heart = document.getElementById("details-wishlist");
        updateWishlistHeart(heart, book, isBookSaved(book.id));
        heart.addEventListener("click", function () {
          const saved = toggleBookWishlist(book, heart);
          if (saved) {
            document.getElementById("details-cart-feedback").textContent = book.title + " added to your wishlist.";
          } else {
            document.getElementById("details-cart-feedback").textContent = book.title + " removed from your wishlist.";
          }
        });
        // Add a copy through the shared cart function and show a short confirmation beside the purchase controls.
        document.getElementById("details-add-to-cart").addEventListener("click", function () {
          addToCart(book);
          document.getElementById("details-cart-feedback").textContent = book.title + " added to cart.";
        });
        document.getElementById("details-message").style.display = "none";
        document.getElementById("details-card").style.display = "flex";
        showRelatedBooks(book);
      }
    }
  }
}

loadBookDetails();
