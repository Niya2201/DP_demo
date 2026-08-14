let cartCount = 0;

function addToCart() {

    cartCount++;

    document.getElementById("cart-count").innerText =
        cartCount;

    alert("Item added to cart ☕");
}


function scrollToMenu() {

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });

}