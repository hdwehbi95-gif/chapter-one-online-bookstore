let books = [];

async function loadBooks() {
  const response = await fetch("data/books.json?v=local-covers");
  if (!response.ok) {
    const message = document.createElement("p");
    message.textContent = "The book catalogue could not be loaded. Please refresh and try again.";
    document.getElementsByTagName("main")[0].appendChild(message);
    return false;
  }

  books = await response.json();
  return true;
}
