const selectedBookValue = sessionStorage.getItem("chapterOneSelectedBook");  // Read the ID saved by the book link.

function createRelatedBookCard(book) {  // Build a link to another book.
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

function showRelatedBooks(selectedBook) {
  const list = document.getElementById("details-related-books");
  const relatedBooks = [];

  for (let i = 0; i < books.length && relatedBooks.length < 3; i++) {
    const book = books[i];
    if (book.id !== selectedBook.id && book.category === selectedBook.category) {
      relatedBooks.push(book);  // Pick books in the same genre first.
    }
  }

  for (let i = 0; i < books.length && relatedBooks.length < 3; i++) {
    const book = books[i];
    if (book.id !== selectedBook.id && book.category !== selectedBook.category) {
      relatedBooks.push(book);  // Fill open spots with books from other genres.
    }
  }

  for (let i = 0; i < relatedBooks.length; i++) {
    list.appendChild(createRelatedBookCard(relatedBooks[i]));
  }

  document.getElementById("details-related").hidden = relatedBooks.length === 0;
}

async function loadBookDetails() {
  const loaded = await loadBooks();  // Wait for the catalogue before looking up the book.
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
        const heart = document.getElementById("details-wishlist");
        updateWishlistHeart(heart, book, isBookSaved(book.id));  // Show whether this book is already saved.
        heart.addEventListener("click", function () {
          const saved = toggleBookWishlist(book, heart);  // Add or remove this book from the wishlist.
          if (saved) {
            document.getElementById("details-cart-feedback").textContent = book.title + " added to your wishlist.";
          } else {
            document.getElementById("details-cart-feedback").textContent = book.title + " removed from your wishlist.";
          }
        });
        document.getElementById("details-add-to-cart").addEventListener("click", function () {
          addToCart(book);  // Add one copy to the cart.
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
