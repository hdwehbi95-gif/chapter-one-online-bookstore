// All pages use the same header IDs so one script can control the search bar.
const headerSearchForm = document.getElementById("header-search-form");
const headerSearchInput = document.getElementById("book-search");
const headerSearchToggle = document.getElementById("header-search-toggle");
const headerSearchIcon = document.getElementById("header-search-icon");
const headerSearchSubmit = document.getElementById("header-search-submit");

// Show the search pill and hide the icon. CSS keeps the icon's space so the nav links stay put.
function openHeaderSearch() {
  headerSearchForm.classList.add("search-open");
  headerSearchToggle.classList.add("search-toggle-hidden");
}

// Hide the bar but keep the typed text available if the reader opens it again.
function closeHeaderSearch() {
  headerSearchForm.classList.remove("search-open");
  headerSearchToggle.classList.remove("search-toggle-hidden");
}

// Treat the icon, field and submit button as part of search so clicks inside the control leave it open.
function isHeaderSearchTarget(target) {
  return target === headerSearchToggle || target === headerSearchIcon || target === headerSearchForm ||
    target === headerSearchInput || target === headerSearchSubmit;
}

// Open the field and move keyboard focus to it so the reader can start typing immediately.
headerSearchToggle.addEventListener("click", function () {
  if (headerSearchForm.classList.contains("search-open")) {
    closeHeaderSearch();
  } else {
    openHeaderSearch();
    headerSearchInput.focus();
  }
});

// Escape closes search and returns focus to the magnifier if focus was inside the search control.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && headerSearchForm.classList.contains("search-open")) {
    const focusSearch = isHeaderSearchTarget(document.activeElement);
    closeHeaderSearch();
    if (focusSearch) {
      headerSearchToggle.focus();
    }
  }
});

// Close on an outside click, even when there is text. The close function preserves the entered term.
document.addEventListener("click", function (event) {
  if (!isHeaderSearchTarget(event.target)) {
    closeHeaderSearch();
  }
});

// Leaving an empty search by keyboard closes it. A typed term remains visible when focus moves.
document.addEventListener("focusin", function (event) {
  if (!isHeaderSearchTarget(event.target) && headerSearchInput.value.trim() === "") {
    closeHeaderSearch();
  }
});

// Save the term for Shop when submitting from another page. Shop has its own submit handler for live results.
headerSearchForm.addEventListener("submit", function () {
  if (document.getElementById("booksContainer") === null) {
    sessionStorage.setItem("chapterOneSearch", headerSearchInput.value.trim());
  }
});
