// Give each page the same cover rendering. The book data supplies the image, title and author.
function showBookCover(container, book) {
  container.textContent = "";

  if (book.image) {
    const image = document.createElement("img");
    image.className = "book-cover-image";
    // Flat covers get a CSS spine. An angled photo already shows the spine, so it uses the basic image style.
    if (!book.angledCover) {
      image.className = "book-cover-image book-with-spine";
    }
    image.alt = book.title + " cover";
    // If the image fails to load, leave the book title in the cover area so the card still makes sense.
    image.addEventListener("error", function () {
      container.textContent = book.title;
    });
    image.src = book.image;
    container.appendChild(image);
  } else {
    // Build a simple title-and-author jacket for records that have no image path.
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
