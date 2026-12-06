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

function renderFeaturedBooks() {
  const container = document.getElementById("featured-books");
  const choices = books.slice(0, -4);  // Save the four newest books for New Arrivals.

  for (let i = 0; i < 4 && choices.length > 0; i++) {
    const index = Math.floor(Math.random() * choices.length);  // Pick a random spot in the list.
    container.appendChild(createHomeBookCard(choices[index], false));
    choices.splice(index, 1);  // Remove this choice so it cannot appear twice.
  }
}

function renderNewArrivals() {
  const container = document.getElementById("new-arrivals");

  // Add new books at the end of books.json so the last entry is the newest.
  for (let i = books.length - 1; i >= 0 && i >= books.length - 4; i--) {
    container.appendChild(createHomeBookCard(books[i], true));
  }
}

async function loadHomeCatalogue() {
  const loaded = await loadBooks();  // Wait for the JSON file before making cards.
  if (!loaded) {
    return;
  }

  renderFeaturedBooks();
  renderNewArrivals();
}

loadHomeCatalogue();
