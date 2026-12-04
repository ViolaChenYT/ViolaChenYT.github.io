const searchForm = document.querySelector("#post-search");
const searchInput = document.querySelector("#post-search-query");
const searchStatus = document.querySelector("#post-search-status");
const posts = Array.from(document.querySelectorAll("#post-search-results li"), (item) => ({
  item,
  text: item.dataset.searchText.toLowerCase(),
}));

function filterPosts() {
  const query = searchInput.value.trim().toLowerCase();
  const terms = query.split(/\s+/);
  let count = 0;

  for (const post of posts) {
    const matches = terms.every((term) => post.text.includes(term));
    post.item.hidden = !matches;
    if (matches) count += 1;
  }

  if (!query) {
    searchStatus.textContent = "";
  } else if (count === 0) {
    searchStatus.textContent = "No matching posts.";
  } else {
    searchStatus.textContent = `${count} matching ${count === 1 ? "post" : "posts"}.`;
  }
}

searchForm.addEventListener("submit", (event) => event.preventDefault());
searchInput.addEventListener("input", filterPosts);
searchForm.hidden = false;
filterPosts();
