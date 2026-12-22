
const products = [
    {
        name: "Wireless Headphones",
        category: "electronics",
        price: "$49.99",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        link: "https://www.amazon.com/s?k=wireless+headphones"
    },
    {
        name: "Smart Watch",
        category: "electronics",
        price: "$39.99",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        link: "https://www.amazon.com/s?k=smart+watch"
    },
    {
        name: "Gaming Keyboard",
        category: "electronics",
        price: "$29.99",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
        link: "https://www.amazon.com/s?k=gaming+keyboard"
    },
    {
        name: "Classic Sunglasses",
        category: "fashion",
        price: "$19.99",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        link: "https://www.amazon.com/s?k=sunglasses"
    },
    {
        name: "Travel Backpack",
        category: "fashion",
        price: "$34.99",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        link: "https://www.amazon.com/s?k=travel+backpack"
    },
    {
        name: "Coffee Maker",
        category: "home",
        price: "$59.99",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
        link: "https://www.amazon.com/s?k=coffee+maker"
    }
];

const productContainer = document.getElementById("products");
const search = document.getElementById("search");

let currentCategory = "all";

function displayProducts() {
    const keyword = search.value.toLowerCase().trim();

    const filtered = products.filter(product => {
        const categoryMatch =
            currentCategory === "all" ||
            product.category === currentCategory;

        const searchMatch =
            product.name.toLowerCase().includes(keyword);

        return categoryMatch && searchMatch;
    });

    productContainer.innerHTML = "";

    if (filtered.length === 0) {
        productContainer.textContent = "No products found.";
        return;
    }

    filtered.forEach(product => {
        productContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}"
                     alt="${product.name}" loading="lazy">

                <h3>${product.name}</h3>

            
                <a class="buy-btn"
                   href="${product.link}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Buy on Amazon
                </a>
            </div>
        `;
    });
}

function filterProducts(category) {
    currentCategory = category;
    displayProducts();
}

search.addEventListener("input", displayProducts);

displayProducts();

const slides = document.querySelectorAll(".slide");
let slideIndex = 0;

setInterval(() => {
    slides[slideIndex].classList.remove("active");
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add("active");
}, 4000);
