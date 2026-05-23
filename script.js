document.getElementById("share-button").addEventListener("click", function() {
    const articleAuthor = this.closest(".article-author");
    articleAuthor.classList.toggle("active");
    this.setAttribute("aria-expanded", articleAuthor.classList.contains("active"));
});
