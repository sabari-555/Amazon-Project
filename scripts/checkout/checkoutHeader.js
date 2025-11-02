import { cart } from "../../data/cart.js";

export function renderCheckoutHeader() {
    let quantity = 0;
    cart.forEach(item => {
        quantity += item.quantity;
    });
    document.querySelector(".js-checkout-quantity").innerHTML = `${quantity} items`;
}