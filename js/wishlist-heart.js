function updateWishlistHeart(button, book, saved) {
  if (saved) {  // Use a filled heart for a saved book.
    button.className = "wishlist-heart wishlist-heart-saved";
    button.innerHTML = '<span aria-hidden="true">♥</span><span class="wishlist-heart-label"></span>';
    button.title = "Remove " + book.title + " from wishlist";
  } else {
    button.className = "wishlist-heart";
    button.innerHTML = '<span aria-hidden="true">♡</span><span class="wishlist-heart-label"></span>';
    button.title = "Add " + book.title + " to wishlist";
  }
  button.getElementsByClassName("wishlist-heart-label")[0].textContent = button.title;  // Give the button a name that can be read aloud.
}

function readSavedBookIds() {
  const saved = localStorage.getItem("chapterOneWishlist");  // Read the wishlist saved in this browser.
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function isBookSaved(bookId) {
  const savedIds = readSavedBookIds();
  return savedIds.indexOf(bookId) !== -1;  // An index of -1 means the book is missing.
}

function toggleBookWishlist(book, button) {
  const savedIds = readSavedBookIds();
  const position = savedIds.indexOf(book.id);
  const saved = position === -1;  // Save the book if its ID is missing.

  if (saved) {
    savedIds.push(book.id);
  } else {
    savedIds.splice(position, 1);  // Take this book ID off the list.
  }

  localStorage.setItem("chapterOneWishlist", JSON.stringify(savedIds));  // Save the new wishlist for the next visit.
  updateWishlistHeart(button, book, saved);  // Change the heart to match the new state.
  return saved;
}
