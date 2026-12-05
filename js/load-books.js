// The pages use this array after the shared loader has finished reading the JSON catalogue.
let books = [];

// Request the local JSON file and wait for the response before using the data. The URL is relative so it also works on GitHub Pages.
async function loadBooks() {
  const response = await fetch("data/books.json?v=local-covers");
  // A failed HTTP response shows a message and tells the calling page to stop before rendering.
  if (!response.ok) {
    const message = document.createElement("p");
    message.textContent = "The book catalogue could not be loaded. Please refresh and try again.";
    document.getElementsByTagName("main")[0].appendChild(message);
    return false;
  }

  // Turn the JSON response into the array used by Home, Shop, Book Details and the other catalogue pages.
  books = await response.json();
  return true;
}
