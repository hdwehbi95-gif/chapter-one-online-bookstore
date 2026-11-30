function showBookCover(container, book) {
  container.textContent = "";

  if (book.image) {
    const image = document.createElement("img");
    image.className = "book-cover-image";
    if (!book.angledCover) {
      image.className = "book-cover-image book-with-spine";
    }
    image.alt = book.title + " cover";
    image.addEventListener("error", function () {
      container.textContent = book.title;
    });
    image.src = book.image;
    container.appendChild(image);
  } else {
    const jacket = document.createElement("div");
    jacket.className = "sample-jacket book-with-spine " + book.coverClass;
    const title = document.createElement("p");
    title.textContent = book.title;
    const author = document.createElement("p");
    author.textContent = book.author;
    jacket.append(title, author);
    container.appendChild(jacket);
  }
}
