// Use an outlined heart for unsaved books and a filled heart for saved books. The label gives the button a clear name for screen readers.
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

// The Wishlist stores book IDs in local storage so the saved state survives a refresh.
function readSavedBookIds() {
  const saved = localStorage.getItem("chapterOneWishlist");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// Check whether this ID already appears in the saved list before drawing its heart.
function isBookSaved(bookId) {
  const savedIds = readSavedBookIds();
  return savedIds.indexOf(bookId) !== -1;
}

// Add or remove the book ID, save the updated list, then redraw the heart without replacing the button.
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
