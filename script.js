
const searchInput = document.getElementById("searchInput");

const restaurantCards =
    document.querySelectorAll(".restaurant-card");

const categoryButtons =
    document.querySelectorAll(".category-btn");

// Search restaurants
searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    restaurantCards.forEach(card => {
        const restaurantName =
            card.querySelector("h3").textContent.toLowerCase();

        const cuisine =
            card.querySelector("p").textContent.toLowerCase();

        card.style.display =
            restaurantName.includes(searchText) ||
            cuisine.includes(searchText)
                ? ""
                : "none";
    });
});

// Filter food categories
categoryButtons.forEach(button => {
    button.addEventListener("click", function () {

        const selectedCategory = this.dataset.category;

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        restaurantCards.forEach(card => {
            const cardCategory = card.dataset.category;

            card.style.display =
                selectedCategory === "All" ||
                cardCategory === selectedCategory
                    ? ""
                    : "none";
        });

        searchInput.value = "";
    });
});

// Order button
document.querySelectorAll(".order-btn").forEach(button => {
    button.addEventListener("click", function () {
        const restaurantName =
            this.parentElement.querySelector("h3").textContent;

        alert("You selected " + restaurantName);
    });
});
