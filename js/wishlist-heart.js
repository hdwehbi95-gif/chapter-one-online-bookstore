function updateWishlistHeart(button, book, saved) {
  if (saved) {
    button.className = "wishlist-heart wishlist-heart-saved";
    button.innerHTML = '<span aria-hidden="true">♥</span><span class="wishlist-heart-label"></span>';
    button.title = "Remove " + book.title + " from wishlist";
  } else {
    button.className = "wishlist-heart";
    button.innerHTML = '<span aria-hidden="true">♡</span><span class="wishlist-heart-label"></span>';
    button.title = "Add " + book.title + " to wishlist";
  }
  button.getElementsByClassName("wishlist-heart-label")[0].textContent = button.title;
}

function readSavedBookIds() {
  const saved = localStorage.getItem("chapterOneWishlist");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function isBookSaved(bookId) {
  const savedIds = readSavedBookIds();
  return savedIds.indexOf(bookId) !== -1;
}

function toggleBookWishlist(book, button) {
  const savedIds = readSavedBookIds();
  const position = savedIds.indexOf(book.id);
  const saved = position === -1;

  if (saved) {
    savedIds.push(book.id);
  } else {
    savedIds.splice(position, 1);
  }

  localStorage.setItem("chapterOneWishlist", JSON.stringify(savedIds));
  updateWishlistHeart(button, book, saved);
  return saved;
}
