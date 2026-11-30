function createHomeBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const link = document.createElement("a");
  link.href = "book-details.html";
  link.addEventListener("click", function () {
    sessionStorage.setItem("chapterOneSelectedBook", JSON.stringify(book.id));
  });

  const cover = document.createElement("div");
  cover.className = "book-cover";
  showBookCover(cover, book);

  const info = document.createElement("div");
  info.className = "book-info";

  const title = document.createElement("h3");
  title.className = "book-details-link";
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = book.author;

  info.append(title, author);
  link.append(cover, info);
  card.appendChild(link);
  return card;
}

function renderHomeBooks(containerId, bookIds) {
  const container = document.getElementById(containerId);

  for (let i = 0; i < bookIds.length; i++) {
    for (let j = 0; j < books.length; j++) {
      if (books[j].id === bookIds[i]) {
        container.appendChild(createHomeBookCard(books[j]));
      }
    }
  }
}

renderHomeBooks("featured-books", [3, 9, 12]);
renderHomeBooks("new-arrivals", [14, 15, 16]);
