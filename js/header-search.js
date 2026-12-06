const headerSearchForm = document.getElementById("header-search-form");  // Get the search form used on each page.
const headerSearchInput = document.getElementById("book-search");
const headerSearchToggle = document.getElementById("header-search-toggle");
const headerSearchIcon = document.getElementById("header-search-icon");
const headerSearchSubmit = document.getElementById("header-search-submit");

function openHeaderSearch() {
  headerSearchForm.classList.add("search-open");  // Show the search bar.
  headerSearchToggle.classList.add("search-toggle-hidden");  // Hide the icon and keep its space.
}

function closeHeaderSearch() {
  headerSearchForm.classList.remove("search-open");  // Close the bar and keep the typed text.
  headerSearchToggle.classList.remove("search-toggle-hidden");
}

function isHeaderSearchTarget(target) {  // Check whether an element is part of search.
  return target === headerSearchToggle || target === headerSearchIcon || target === headerSearchForm ||
    target === headerSearchInput || target === headerSearchSubmit;
}

headerSearchToggle.addEventListener("click", function () {
  if (headerSearchForm.classList.contains("search-open")) {
    closeHeaderSearch();
  } else {
    openHeaderSearch();
    headerSearchInput.focus();  // Let the reader start typing right away.
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && headerSearchForm.classList.contains("search-open")) {  // Close search when Escape is pressed.
    const focusSearch = isHeaderSearchTarget(document.activeElement);
    closeHeaderSearch();
    if (focusSearch) {
      headerSearchToggle.focus();  // Return keyboard focus to the icon.
    }
  }
});

document.addEventListener("click", function (event) {
  if (!isHeaderSearchTarget(event.target)) {  // Close when someone clicks outside.
    closeHeaderSearch();
  }
});

document.addEventListener("focusin", function (event) {
  if (!isHeaderSearchTarget(event.target) && headerSearchInput.value.trim() === "") {  // Close an empty search when focus leaves.
    closeHeaderSearch();
  }
});

headerSearchForm.addEventListener("submit", function (event) {
  const searchText = headerSearchInput.value.trim();
  if (searchText === "") {
    event.preventDefault();  // Stay on this page if the search is blank.
    headerSearchInput.focus();
    return;
  }

  if (document.getElementById("booksContainer") === null) {
    sessionStorage.setItem("chapterOneSearch", searchText);  // Keep the search text for the Shop page.
  }
});
