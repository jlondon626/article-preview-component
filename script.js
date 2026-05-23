document.getElementById("share-button").addEventListener("click", function() {
    const articleAuthor = this.closest(".article-author");
    articleAuthor.classList.toggle("active");
    
    const isOpen = articleAuthor.classList.contains("active");
    this.setAttribute("aria-expanded", isOpen);

    const firstShareOption = articleAuthor.querySelector("#share-options a");

    if (isOpen) {
        firstShareOption.focus();
    }
});
