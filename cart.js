// اطلاعات محصولات

const products = [

    {
        id: 1,
        name: "پانسمان آلژینات",
        price: 250000,
        stock: 5
    },

    {
        id: 2,
        name: "پانسمان هیدروژل",
        price: 180000,
        stock: 3
    },

    {
        id: 3,
        name: "پانسمان آنتی‌باکتریال",
        price: 320000,
        stock: 0
    },

    {
        id: 4,
        name: "محلول شست‌وشوی زخم",
        price: 150000,
        stock: 7
    }

];


// آرایه سبد خرید

const cart = [];


// انتخاب عناصر HTML

const productList = document.querySelector("#product-list");

const cartItems = document.querySelector("#cart-items");

const cartTotal = document.querySelector("#cart-total");

const statusMessage = document.querySelector("#status");


// تابع نمایش محصولات

function renderProducts() {

    productList.replaceChildren();

    for (let i = 0; i < products.length; i++) {

        const card = document.createElement("article");

        card.classList.add("product-card");

        const name = document.createElement("h3");

        name.textContent = products[i].name;

        const price = document.createElement("p");

        price.textContent =
            "قیمت: " +
            products[i].price.toLocaleString("fa-IR") +
            " تومان";

        const stock = document.createElement("p");

        stock.textContent =
            "موجودی: " + products[i].stock;

        const button = document.createElement("button");

        button.type = "button";

        button.classList.add("add-to-cart");

        button.dataset.productId = products[i].id;

        if (products[i].stock > 0) {

            button.textContent = "افزودن به سبد خرید";

        } else {

            button.textContent = "ناموجود";

            button.disabled = true;

        }

        card.append(name, price, stock, button);

        productList.append(card);

    }

}


// تابع نمایش سبد خرید

function renderCart() {

    cartItems.replaceChildren();

    let total = 0;

    let totalQuantity = 0;


    // بررسی خالی بودن سبد خرید

    if (cart.length === 0) {

        const emptyItem = document.createElement("li");

        emptyItem.textContent = "سبد خرید خالی است.";

        cartItems.append(emptyItem);

    }


    // نمایش محصولات سبد خرید

    for (let i = 0; i < cart.length; i++) {

        const item = document.createElement("li");

        item.textContent =
            cart[i].name +
            " | قیمت واحد: " +
            cart[i].price.toLocaleString("fa-IR") +
            " تومان" +
            " | تعداد: " +
            cart[i].quantity;

        cartItems.append(item);


        // محاسبه مبلغ کل

        total += cart[i].price * cart[i].quantity;


        // محاسبه تعداد کل محصولات

        totalQuantity += cart[i].quantity;

    }


    // نمایش مبلغ کل

    cartTotal.textContent =
        total.toLocaleString("fa-IR") + " تومان";


    // نمایش تعداد کل محصولات

    cartCount.textContent =
        totalQuantity.toLocaleString("fa-IR");


    // غیرفعال کردن دکمه خالی کردن سبد در صورت خالی بودن

    clearCartButton.disabled = cart.length === 0;

}


// دریافت کلیک دکمه‌ها

productList.addEventListener("click", function(event) {

    const button = event.target.closest(".add-to-cart");

    if (!button) {

        return;

    }


clearCartButton.addEventListener("click", function() {

    cart.length = 0;

    statusMessage.textContent =
        "سبد خرید با موفقیت خالی شد.";

    renderCart();

});

    const productId = Number(button.dataset.productId);

    let selectedProduct = null;

    // پیدا کردن محصول

    for (let i = 0; i < products.length; i++) {

        if (products[i].id === productId) {

            selectedProduct = products[i];

            break;

        }

    }

    if (selectedProduct === null) {

        return;

    }

    // پیدا کردن محصول در سبد خرید

    let cartItem = null;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            cartItem = cart[i];

            break;

        }

    }


    // کنترل موجودی

    if (
        cartItem !== null &&
        cartItem.quantity >= selectedProduct.stock
    ) {

        statusMessage.textContent =
            "موجودی این محصول برای افزودن بیشتر کافی نیست.";

        return;

    }


    // اضافه کردن محصول یا افزایش تعداد

    if (cartItem === null) {

        cart.push({

            id: selectedProduct.id,

            name: selectedProduct.name,

            price: selectedProduct.price,

            quantity: 1

        });

    } else {

        cartItem.quantity++;

    }


    // نمایش نتیجه

    statusMessage.textContent =
        selectedProduct.name + " به سبد خرید اضافه شد.";

    renderCart();

});


// اجرای اولیه

renderProducts();

renderCart();