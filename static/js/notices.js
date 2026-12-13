const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const noticeCards = document.querySelectorAll(".notice-card");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");

let selectedCategory = "all";


// Search and category filtering

function filterNotices() {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    noticeCards.forEach(card => {

        const category = card.dataset.category;
        const content = card.textContent.toLowerCase();

        const matchesSearch = content.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const visible = matchesSearch && matchesCategory;

        card.style.display = visible ? "flex" : "none";

        if (visible) {
            visibleCount++;
        }

    });

    emptyState.style.display =
        visibleCount === 0 ? "block" : "none";

    resultCount.textContent =
        `Showing ${visibleCount} of ${noticeCards.length} notices · Demo data`;
}

searchInput.addEventListener("input", filterNotices);


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        filterNotices();

    });

});


// Notice details popup

const dialog = document.getElementById("noticeDialog");

document.querySelectorAll(".details-btn").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".notice-card");

        document.getElementById("dialogTitle").textContent =
            card.querySelector("h2").textContent;

        document.getElementById("dialogDescription").textContent =
            card.querySelector(".notice-description").textContent.trim();

        document.getElementById("dialogDate").textContent =
            card.querySelector(".notice-date").textContent.trim();

        document.getElementById("dialogCategory").textContent =
            "Category: " +
            card.querySelector(".category-badge").textContent.trim();

        dialog.showModal();

    });

});


document.getElementById("closeDialog")
    .addEventListener("click", () => dialog.close());


// Initial result count

filterNotices();