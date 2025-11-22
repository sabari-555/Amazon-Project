import { renderOrderSummary } from "../../scripts/checkout/order-summary.js";
import { loadFromStorage, cart } from "../../data/cart.js";
import { loadProducts, loadProductsFetch } from "../../data/products.js";

//integrated test
describe("Test suite : renderOrderSummary", () => {
    const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
    const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

    beforeAll((done) => {
        loadProductsFetch().then(() => {
            done();
        })
    })

    beforeEach(() => {
        spyOn(localStorage, "setItem");

        document.querySelector(".orderSummary-test-container").innerHTML = `
            <div class="js-order-summary"></div>
            <div class="js-checkout-quantity"></div>
            <div class="js-payment-summary"></div>
            <div class="js-delivery-option"></div>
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
        expect(
            document.querySelector(`.js-product-name-test-${productId1}`).innerText
        ).toContain("Black and Gray Athletic Cotton Socks - 6 Pairs");
        expect(
            document.querySelector(`.js-product-name-test-${productId2}`).innerText
        ).toContain("Intermediate Size Basketball");
        expect(
            document.querySelector(`.js-product-price-test-${productId1}`).innerText
        ).toContain("$10.90");
        expect(
            document.querySelector(`.js-product-price-test-${productId2}`).innerText
        ).toContain("$20.95");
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
        expect(
            document.querySelector(`.js-product-name-test-${productId2}`).innerText
        ).toContain("Intermediate Size Basketball");
    });

    it("Test for updating delivery option", () => {
        document.querySelector(`.js-delivery-option-input-${productId1}-3`).click();
        expect(
            document.querySelector(`.js-delivery-option-input-${productId1}-3`).checked
        ).toEqual(true);
        expect(cart.length).toEqual(2);
        expect(cart[0].deliveryOptionsId).toEqual("3");
        expect(
            document.querySelector(".js-payment-summary-shipping-test").innerText
        ).toEqual("$14.98");
        expect(
            document.querySelector(`.js-total-payment-test`).innerText
        ).toEqual("$63.50");
    })

    afterEach(() => {
        document.querySelector(".orderSummary-test-container").innerHTML = ' ';
    })
})