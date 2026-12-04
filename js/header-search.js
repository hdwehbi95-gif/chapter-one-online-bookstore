const headerSearchForm = document.getElementById("header-search-form");
const headerSearchInput = document.getElementById("book-search");
const headerSearchToggle = document.getElementById("header-search-toggle");
const headerSearchIcon = document.getElementById("header-search-icon");
const headerSearchSubmit = document.getElementById("header-search-submit");

function openHeaderSearch() {
  headerSearchForm.classList.add("search-open");
  headerSearchToggle.classList.add("search-toggle-hidden");
}

function closeHeaderSearch() {
  headerSearchForm.classList.remove("search-open");
  headerSearchToggle.classList.remove("search-toggle-hidden");
}

function isHeaderSearchTarget(target) {
  return target === headerSearchToggle || target === headerSearchIcon || target === headerSearchForm ||
    target === headerSearchInput || target === headerSearchSubmit;
}

headerSearchToggle.addEventListener("click", function () {
  if (headerSearchForm.classList.contains("search-open")) {
    closeHeaderSearch();
  } else {
    openHeaderSearch();
    headerSearchInput.focus();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && headerSearchForm.classList.contains("search-open")) {
    const focusSearch = isHeaderSearchTarget(document.activeElement);
    closeHeaderSearch();
    if (focusSearch) {
      headerSearchToggle.focus();
    }
  }
});

document.addEventListener("click", function (event) {
  if (!isHeaderSearchTarget(event.target)) {
    closeHeaderSearch();
  }
});

document.addEventListener("focusin", function (event) {
  if (!isHeaderSearchTarget(event.target) && headerSearchInput.value.trim() === "") {
    closeHeaderSearch();
  }
});

headerSearchForm.addEventListener("submit", function () {
  if (document.getElementById("booksContainer") === null) {
    sessionStorage.setItem("chapterOneSearch", headerSearchInput.value.trim());
  }
});
