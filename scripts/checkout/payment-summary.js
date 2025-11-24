import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { deliveryOptions, getDeliveryOption } from "../../data/deliveryOptions.js";
import { formatCurrency } from "../utils/money.js";
import { addOrders } from "../../data/orders.js";

export function renderPaymentSummary() {
    let productPriceCents = 0;
    let deliveryPriceCents = 0;

    cart.forEach(cartItem => {
        const product = getProduct(cartItem.productId);
        productPriceCents += product.priceCents * cartItem.quantity;
        const deliveryOption = getDeliveryOption(cartItem.deliveryOptionsId);
        deliveryPriceCents += deliveryOption.priceCents;
    });

    const totalBeforeTax = productPriceCents + deliveryPriceCents;

    const taxCents = totalBeforeTax * 0.1;

    const totalCents = totalBeforeTax + taxCents;

    const paymentSummaryHTML = `
        <div class="payment-summary-title">
        Order Summary
        </div>

        <div class="payment-summary-row">
        <div class="js-items">Items ():</div>
        <div class="payment-summary-money">$${formatCurrency(productPriceCents)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money js-payment-summary-shipping-test">$${formatCurrency(deliveryPriceCents)}</div>
        </div>

        <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${formatCurrency(totalBeforeTax)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
        </div>

        <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money js-total-payment-test">$${formatCurrency(totalCents)}</div>
        </div>

        <button class="place-order-button button-primary
         js-place-order">
        Place your order
        </button>
    `;

    document.querySelector(".js-payment-summary").innerHTML = paymentSummaryHTML;

    function cartQtyItems() {
        let quantity = 0;
        cart.forEach((item) => {
            //console.log(item);
            quantity += item.quantity;
        })
        document.querySelector(".js-items").innerHTML = `Items (${quantity}):`;
    }
    cartQtyItems();

    document.querySelector(".js-place-order")
        .addEventListener("click", async () => {
            try {
                const response = await fetch('https://supersimplebackend.dev/orders', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        cart: cart
                    })
                });

                const order = await response.json();

                addOrders(order);
            } catch (error) {
                console.log("Unexpected error. Please try again.");
            }

            window.location.href = 'orders.html';
        })
}