fetch("products.json")
    .then(res => res.json())
    .then(products => {

        const container = document.getElementById("products");

        products.forEach(product => {

            const card = document.createElement("div");
            card.className = "prod";

            card.innerHTML = `
                <img src="${product.image}" class="prod-img">

                <h4 class="prod-name">${product.name}</h4>

                <div class="price-buy">
                    <p class="prod-price">$${product.price}</p>

                    <button class="buy-btn btn-group">
                        Buy Now
                    </button>
                </div>
            `;

            card.addEventListener("click", () => {
                window.location.href =
                    `product-details.html?id=${product.id}`;
            });

            container.appendChild(card);

        });

    });