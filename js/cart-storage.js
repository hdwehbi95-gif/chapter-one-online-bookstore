function addToCart(book) {
    const savedCart = localStorage.getItem("chapterOneCart");
    let cartItems = [];

    if (savedCart !== null) {
        cartItems = JSON.parse(savedCart);
    }

    let bookIsInCart = false;

    for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].bookId === book.id) {
            cartItems[i].quantity = cartItems[i].quantity + 1;
            bookIsInCart = true;
        }
    }

    if (!bookIsInCart) {
        cartItems.push({ bookId: book.id, quantity: 1 });
    }

    localStorage.setItem("chapterOneCart", JSON.stringify(cartItems));
    updateNavCartCount(cartItems);
}

function updateNavCartCount(items) {
    const badge = document.getElementById("nav-cart-count");
    if (badge !== null) {
        let quantity = 0;
        for (let i = 0; i < items.length; i++) {
            quantity = quantity + items[i].quantity;
        }
        badge.textContent = quantity;
    }
}

const navSavedCart = localStorage.getItem("chapterOneCart");
if (navSavedCart !== null) {
    updateNavCartCount(JSON.parse(navSavedCart));
}
