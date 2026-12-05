// Build one clickable card from a book object. Featured and New Arrivals reuse the same card layout.
function createHomeBookCard(book, isNewArrival) {
  const card = document.createElement("article");
  card.className = "book-card";

  const link = document.createElement("a");
  link.href = "book-details.html?v=shop-details";
  // Store the book ID for this tab so Book Details can find the selected record after navigation.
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

  const author = document.createElement("p");
  author.textContent = book.author;

  const price = document.createElement("p");
  price.className = "home-book-price";
  price.textContent = book.price;
  info.append(title, author, price);

  link.append(cover, info);
  // Only the New Arrivals section adds a New badge to the cover.
  if (isNewArrival) {
    const badge = document.createElement("span");
    badge.className = "home-new-badge";
    badge.textContent = "New";
    link.appendChild(badge);
  }

  card.appendChild(link);
  return card;
}

// Look up the chosen IDs in the catalogue and render in the order set for this section.
function renderHomeBooks(containerId, bookIds, isNewArrival) {
  const container = document.getElementById(containerId);

  for (let i = 0; i < bookIds.length; i++) {
    for (let j = 0; j < books.length; j++) {
      if (books[j].id === bookIds[i]) {
        container.appendChild(createHomeBookCard(books[j], isNewArrival));
      }
    }
  }
}

// Wait for books.json before rendering. Keep the section lists as IDs so the catalogue stays the source of book information.
async function loadHomeCatalogue() {
  const loaded = await loadBooks();
  if (!loaded) {
    return;
  }

  renderHomeBooks("featured-books", [3, 9, 12, 4], false);
  renderHomeBooks("new-arrivals", [14, 15, 16, 13], true);
}

loadHomeCatalogue();
