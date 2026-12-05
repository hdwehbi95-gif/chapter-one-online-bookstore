function createHomeBookCard(book, isNewArrival) {  // Build a clickable card for either section.
  const card = document.createElement("article");
  card.className = "book-card";

  const link = document.createElement("a");
  link.href = "book-details.html?v=shop-details";
  link.addEventListener("click", function () {
    sessionStorage.setItem("chapterOneSelectedBook", JSON.stringify(book.id));  // Save the ID for Book Details.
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
  if (isNewArrival) {  // Add the New badge only for arrivals.
    const badge = document.createElement("span");
    badge.className = "home-new-badge";
    badge.textContent = "New";
    link.appendChild(badge);
  }

  card.appendChild(link);
  return card;
}

function renderHomeBooks(containerId, bookIds, isNewArrival) {  // Show the chosen books in ID list order.
  const container = document.getElementById(containerId);

  for (let i = 0; i < bookIds.length; i++) {
    for (let j = 0; j < books.length; j++) {
      if (books[j].id === bookIds[i]) {
        container.appendChild(createHomeBookCard(books[j], isNewArrival));
      }
    }
  }
}

async function loadHomeCatalogue() {
  const loaded = await loadBooks();  // Wait for the JSON file before making cards.
  if (!loaded) {
    return;
  }

  renderHomeBooks("featured-books", [3, 9, 12, 4], false);
  renderHomeBooks("new-arrivals", [14, 15, 16, 13], true);
}

loadHomeCatalogue();
