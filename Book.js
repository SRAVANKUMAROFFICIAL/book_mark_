const addBookmarkBtn = document.getElementById("add-bookmark");
const bookmarkList = document.getElementById("bookmark-list");
const bookmarkNameInput = document.getElementById("bookmark-name");
const bookmarkUrlInput = document.getElementById("bookmark-url");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const toggleMoreBtn = document.getElementById("toggle-more");

document.addEventListener("DOMContentLoaded", loadBookmarks);

addBookmarkBtn.addEventListener("click", function () {
  const name = bookmarkNameInput.value.trim();
  const url = bookmarkUrlInput.value.trim();

  if (!name || !url) {
    alert("Please enter both name and URL.");
    return;
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    alert("Please enter a valid URL starting with http:// or https://");
    return;
  }

  saveBookmark(name, url);
  bookmarkNameInput.value = "";
  bookmarkUrlInput.value = "";
  renderBookmarks();
});

function addBookmark(name, url) {
  const li = document.createElement("li");
  li.dataset.name = name.toLowerCase();
  li.dataset.url = url;

  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  link.target = "_blank";

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.addEventListener("click", function () {
    removeBookmarkFromStorage(name, url);
    renderBookmarks();
  });

  li.appendChild(link);
  li.appendChild(removeButton);
  bookmarkList.appendChild(li);
}

function getBookmarksFromStorage() {
  const bookmarks = localStorage.getItem("bookmarks");
  return bookmarks ? JSON.parse(bookmarks) : [];
}

function saveBookmark(name, url) {
  const bookmarks = getBookmarksFromStorage();
  bookmarks.push({ name, url });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function removeBookmarkFromStorage(name, url) {
  let bookmarks = getBookmarksFromStorage();
  bookmarks = bookmarks.filter(b => !(b.name === name && b.url === url));
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function renderBookmarks() {
  bookmarkList.innerHTML = "";
  let bookmarks = getBookmarksFromStorage();

  const sortType = sortSelect.value;
  if (sortType === "az") bookmarks.sort((a, b) => a.name.localeCompare(b.name));
  if (sortType === "za") bookmarks.sort((a, b) => b.name.localeCompare(a.name));
  if (sortType === "new") bookmarks.reverse();
  if (sortType === "old") {} // default

  const searchText = searchInput.value.toLowerCase();
  bookmarks = bookmarks.filter(b => b.name.toLowerCase().includes(searchText));

  const firstFour = bookmarks.slice(0, 3);
  firstFour.forEach(b => addBookmark(b.name, b.url));

  if (bookmarks.length > 3) {
    toggleMoreBtn.style.display = "block";
  } else {
    toggleMoreBtn.style.display = "none";
  }

  if (toggleMoreBtn.dataset.expanded === "true") {
    bookmarks.slice(3).forEach(b => addBookmark(b.name, b.url));
    toggleMoreBtn.textContent = "Show Less ▲";
  } else {
    toggleMoreBtn.textContent = "Show More ▼";
  }
}

function loadBookmarks() {
  renderBookmarks();
}

searchInput.addEventListener("input", renderBookmarks);
sortSelect.addEventListener("change", renderBookmarks);

toggleMoreBtn.addEventListener("click", () => {
  toggleMoreBtn.dataset.expanded = toggleMoreBtn.dataset.expanded === "true" ? "false" : "true";
  renderBookmarks();
});
