let books = [];  // Hold the books used across the site.

async function loadBooks() {
  const response = await fetch("data/books.json?v=local-covers");  // Ask for the local JSON file.
  if (!response.ok) {  // Show an error if the file cannot be read.
    const message = document.createElement("p");
    message.textContent = "The book catalogue could not be loaded. Please refresh and try again.";
    document.getElementsByTagName("main")[0].appendChild(message);
    return false;  // Tell the page to stop loading its cards.
  }

  books = await response.json();  // Read the JSON into the books list.
  return true;
}
