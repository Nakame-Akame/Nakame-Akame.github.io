// app.js

document.addEventListener('DOMContentLoaded', () => {
    const productContainer = document.getElementById('product-container');

    fetchProducts();

    function fetchProducts() {
        import('../products/products.js')
            .then(module => {
                const products = module.getProducts();
                displayProducts(products);
            })
            .catch(error => console.error('Error loading products:', error));
    }

    function displayProducts(products) {
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('product');

            productDiv.innerHTML = `
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <p>Price: $${product.price}</p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            `;

            productContainer.appendChild(productDiv);
        });

        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', addToCart);
        });
    }

    function addToCart(event) {
        const productId = event.target.getAttribute('data-id');
        console.log(`Product ${productId} added to cart.`);
        // Here you can add functionality to manage the cart
    }
});