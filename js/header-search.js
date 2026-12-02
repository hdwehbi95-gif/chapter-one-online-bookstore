const headerSearchForm = document.getElementById("header-search-form");
const headerSearchInput = document.getElementById("book-search");

headerSearchForm.addEventListener("submit", function () {
    sessionStorage.setItem("chapterOneSearch", headerSearchInput.value.trim());
});