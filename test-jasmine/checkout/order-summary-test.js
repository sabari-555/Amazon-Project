import { renderOrderSummary } from "../../scripts/checkout/order-summary.js";
import { loadFromStorage, cart } from "../../data/cart.js";

//integrated test
describe("Test suite : renderOrderSummary", () => {
    const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
    const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";
    beforeEach(() => {
        spyOn(localStorage, "setItem");

        document.querySelector(".orderSummary-test-container").innerHTML = `
            <div class="js-order-summary"></div>
            <div class="js-checkout-quantity"></div>
            <div class="js-payment-summary"></div>
        `;

        spyOn(localStorage, "getItem").and.callFake(() => {
            return JSON.stringify([{
            productId : productId1,
            quantity : 2,
            deliveryOptionsId : '1'
            },{
                productId : productId2,
                quantity : 1,
                deliveryOptionsId : '2'
            }]);
        })
        loadFromStorage();
        renderOrderSummary();
    });

    it("Display the order summary cart", () => {
        
        expect(
            document.querySelectorAll(".js-cart-container-test").length
        ).toEqual(2);
        expect(
            document.querySelector(`.js-product-quantity-${productId1}`).innerText
        ).toContain("Quantity: 2");
        expect(
            document.querySelector(`.js-product-quantity-${productId2}`).innerText
        ).toContain("Quantity: 1");

        document.querySelector(".orderSummary-test-container").innerHTML = ' ';
    })

    it("Remove a product", () => {

        document.querySelector(`.js-delete-quantity-link-${productId1}`).click();
        expect(
            document.querySelectorAll(".js-cart-container-test").length
        ).toEqual(1);
        expect(
            document.querySelector(`.js-cart-container-${productId1}`)
        ).toEqual(null);
        expect(
            document.querySelector(`.js-cart-container-${productId2}`)
        ).not.toEqual();
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual(productId2);

        document.querySelector(".orderSummary-test-container").innerHTML = ' ';
    })
})