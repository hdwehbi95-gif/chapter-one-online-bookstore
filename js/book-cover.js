function showBookCover(container, book) {
  container.textContent = "";

  if (book.image) {  // Use a cover image if there is one.
    const image = document.createElement("img");
    image.className = "book-cover-image";
    if (!book.angledCover) {  // Add a spine to flat covers.
      image.className = "book-cover-image book-with-spine";
    }
    image.alt = book.title + " cover";
    image.addEventListener("error", function () {
      container.textContent = book.title;  // Show the title if the image fails.
    });
    image.src = book.image;
    container.appendChild(image);
  } else {
    const jacket = document.createElement("div");  // Make a text cover when there is no image.
    jacket.className = "sample-jacket book-with-spine " + book.coverClass;
    const title = document.createElement("p");
    title.textContent = book.title;
    const author = document.createElement("p");
    author.textContent = book.author;
    jacket.append(title, author);
    container.appendChild(jacket);
  }
}
