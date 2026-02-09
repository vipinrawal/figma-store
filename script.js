
async function getProducts() {
    const response = await fetch("./Ecommercedata.json");
    const data = await response.json();
    const allProducts = [
        ...data.products[0].mens.map(p => ({ ...p, type: "mens" })),
        ...data.products[0].womens.map(p => ({ ...p, type: "womens" })),
        ...data.products[0].accessories.map(p => ({ ...p, type: "accessories" }))
    ];
    return allProducts;
}

function goToCategory(type) {
    window.location.href = `category.html?type=${type}`;
}

async function renderCategoryPage() {
    const data = await getProducts()
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const filtered = data.filter((p) => p.type == type);
    console.log(filtered);
    document.getElementById("categoryTitle").innerText = `CATEGORY ${type.toUpperCase()}`
    filtered.forEach((elem) => {
        document.getElementById("productList").innerHTML +=
            `<div id="box"><a href="product.html?id=${elem.id}"><img width=20vw src="${elem.thumbnail}" alt=""></img><p>New! ${elem.title} <span>Rs ${elem.price}</span></p></a></div>`;
    });
}

async function load() {
    const params = new URLSearchParams(window.location.search)
    const id = params.get("id");
    const data = await getProducts();
    const product = data.find(p => p.id == id)

    document.getElementById("main-image").innerHTML = `<img id="mainImage" src="${product.thumbnail}" alt=""></img>`
    product.images.forEach((i) => {
        document.getElementById("thumbnails").innerHTML += `<img class="thumb" src="${i}"></img>`
    })

    const mainImage = document.getElementById("mainImage");
    const thumbnails = document.querySelectorAll(".thumb");
    thumbnails.forEach(function (thumbnail) {
        thumbnail.addEventListener("click", function () {
            mainImage.src = this.src;
            thumbnails.forEach(img => img.classList.remove("active"));
            this.classList.add("active");
        });
    });

    document.getElementById("info-title").innerText = product.title
    document.getElementById("info-description").innerText = product.description

    const decreaseBtn = document.getElementById("decrease");
    const increaseBtn = document.getElementById("increase");
    const quantityInput = document.getElementById("quantity");
    const buyBtn = document.getElementById("buyBtn");
    function checkQuantity() {
        let quantity = parseInt(quantityInput.value);

        if (quantity <= 0) {
            buyBtn.disabled = true;
        } else {
            buyBtn.disabled = false;
        }
    }

    let quantity = 0;

    increaseBtn.addEventListener("click", function () {
        quantity++;
        quantityInput.value = quantity;
        checkQuantity();
    });

    decreaseBtn.addEventListener("click", function () {
        if (quantity > 0) {
            quantity--;
            quantityInput.value = quantity;
        }
        checkQuantity();
    });
    buyBtn.addEventListener("click", function () {
        window.location.href = "form.html"
    })
    checkQuantity();
}