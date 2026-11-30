const selectedBookValue = sessionStorage.getItem("chapterOneSelectedBook");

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
      document.getElementById("details-add-to-cart").addEventListener("click", function () {
        addToCart(book);
        document.getElementById("details-cart-feedback").textContent = book.title + " added to cart.";
      });
      document.getElementById("details-message").style.display = "none";
      document.getElementById("details-card").style.display = "flex";
      document.getElementById("details-reviews").style.display = "block";
    }
  }
}
