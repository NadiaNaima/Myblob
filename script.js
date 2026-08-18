const button = document.getElementById("darkMode");
const search = document.getElementById("search");
const posts = document.querySelectorAll(".post");

const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

if (button) {
    button.addEventListener("click", function () {
        document.body.classList.toggle("dark");
    });
}

if (search) {
    search.addEventListener("input", function () {
        const searchText = search.value.toLowerCase();

        posts.forEach(function (post) {
            const text = post.textContent.toLowerCase();

            post.style.display =
                text.includes(searchText) ? "block" : "none";
        });
    });
}

if (menuButton) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("open");
    });
}