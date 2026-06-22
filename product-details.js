const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

fetch("products.json")
    .then(res => res.json())
    .then(products => {

        const product = products.find(p => p.id === id);

        const container = document.getElementById("product-details");

        if (!product) {
            container.innerHTML = "<h2>Product not found.</h2>";
            return;
        }

        let sizes = "";

        if (product.size.length > 0) {

            sizes = `
                <label><strong>Size:</strong></label>

                <select id="size">
                    ${product.size.map(size =>
                        `<option>${size}</option>`
                    ).join("")}
                </select>
            `;
        }

        container.innerHTML = `

            <div class="product-image">

                <img src="${product.image}" alt="${product.name}">

            </div>

            <div class="product-info">

                <h2>${product.name}</h2>

                <h3>$${product.price}</h3>

                <p>${product.description}</p>

                ${sizes}

                <br><br>

                <button class="buy-btn btn-group">
                    Add to Cart
                </button>

            </div>

        `;

        const reviewsContainer = document.getElementById("reviews-container");

        if (product.reviews.length === 0) {
            reviewsContainer.innerHTML = "<p>No reviews yet.</p>";
        } else {

            product.reviews.forEach(review => {

                reviewsContainer.innerHTML += `
                    <div class="review-card">
                        <h4>${review.name}</h4>
                        <p>${"⭐".repeat(review.rating)}</p>
                        <p>${review.comment}</p>
                    </div>
                `;

            });

        }

        const relatedContainer = document.getElementById("related-products");

        // Get all products except the current one
        const relatedProducts = products.filter(p => p.id !== id).slice(0, 4);

        relatedProducts.forEach(item => {

            const card = document.createElement("div");
            card.className = "prod";

            card.innerHTML = `
                <img src="${item.image}" class="prod-img">

                <h4 class="prod-name">${item.name}</h4>

                <div class="price-buy">
                    <p class="prod-price">$${item.price}</p>
                    <button class="buy-btn btn-group">View</button>
                </div>
            `;

            card.addEventListener("click", () => {
                window.location.href = `product-details.html?id=${item.id}`;
            });

            relatedContainer.appendChild(card);
        });

    })
    .catch(error => console.error(error));
