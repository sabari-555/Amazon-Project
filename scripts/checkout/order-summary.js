import { cart, removeFromCart, updateQuantity, updateDeliveryOption} from "../../data/cart.js";
import { products, getProduct} from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {deliveryOptions, getDeliveryOption} from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./payment-summary.js";
import { renderCheckoutHeader } from "./checkoutHeader.js";

export function renderOrderSummary() {

    let cartSummaryHTML = '';
    cart.forEach((cartItem) => {
        const productId = cartItem.productId;

        const matchingProduct = getProduct(productId);
        
        const deliveryOptionId = cartItem.deliveryOptionsId;
        const deliveryOption = getDeliveryOption(deliveryOptionId);

        const today = dayjs();
        let deliveryDate = today.add(deliveryOption.deliveryDate, 'days');
        const deliveryString =  deliveryDate.format("dddd, MMMM D");

        cartSummaryHTML += `
        <div id="cart-container" class="cart-item-container 
        js-cart-container-test 
        js-cart-container-${matchingProduct.id}">
            <div class="delivery-date">
                Delivery date: ${deliveryString}
            </div>

            <div class="cart-item-details-grid">
                <img class="product-image"
                src="${matchingProduct.image}">

                <div class="cart-item-details">
                    <div class="product-name js-product-name-test-${matchingProduct.id}">
                        ${matchingProduct.name}
                    </div>
                    <div class="product-price
                     js-product-price-test-${matchingProduct.id}">
                        $${formatCurrency(matchingProduct.priceCents)}
                    </div>
                    <div class="product-quantity 
                    js-product-quantity-${matchingProduct.id}">
                        <span>
                        Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                        </span>
                        <span class="update-quantity-link link-primary js-update-quantity-link"
                        data-product-id = ${matchingProduct.id}>
                        Update
                        </span>
                        <span><input 
                        class="quantity-input link-primary js-quantity-input-${matchingProduct.id} js-quantity-input"></span>
                        <span class="save-quantity-link link-primary js-save-quantity-link" data-productqty-id = ${matchingProduct.id}
                        >Save</span>
                        <span class="delete-quantity-link link-primary js-delete-quantity-link 
                        js-delete-quantity-link-${matchingProduct.id}" 
                        data-product-id = ${matchingProduct.id}>
                        Delete
                        </span>
                    </div>
                </div>

                <div class="delivery-options">
                    <div class="delivery-options-title">
                        Choose a delivery option:
                    </div>
                    ${deliveryOptionsHTML(matchingProduct, cartItem)}
                </div>
            </div>
        </div>
        `;
    })

    function deliveryOptionsHTML(matchingProduct, cartItem) {
        
        let html ='';
        
        deliveryOptions.forEach((deliveryOption) => {
            
            const today = dayjs();
            let deliveryDate = today.add(deliveryOption.deliveryDate, 'days');
            const deliveryString =  deliveryDate.format("dddd, MMMM D");

            const priceString = deliveryOption.priceCents === 0 ? 'FREE' : `$${formatCurrency(deliveryOption.priceCents)}`;
            //console.log(deliveryString)
            const isChecked = deliveryOption.id === cartItem.deliveryOptionsId;
            html +=`
                    <div class="delivery-option js-delivery-option 
                    js-delivery-options-test-${matchingProduct.id}-${deliveryOption.id}"
                        data-product-id="${matchingProduct.id}"
                        data-delivery-options-id="${deliveryOption.id}">
                        <input type="radio"
                        ${isChecked ? 'checked' : ''}
                        class="delivery-option-input
                         js-delivery-option-input-${matchingProduct.id}-${deliveryOption.id}"
                        name="delivery-option-${matchingProduct.id}">
                        <div>
                            <div class="delivery-option-date">
                                ${deliveryString}
                            </div>
                            <div class="delivery-option-price">
                                $${priceString} - Shipping
                            </div>
                        </div>
                    </div>
                    `;
        });
        return html;  
    } 

    document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

    //code for delete button
    document.querySelectorAll(".js-delete-quantity-link").forEach((link) =>{
        link.addEventListener("click",() => {
            const productId = link.dataset.productId;
            removeFromCart(productId);
            // let container = document.querySelector(`.js-cart-container-${productId}`);
            // container.remove();
            renderCheckoutHeader();
            renderOrderSummary();
            renderPaymentSummary();
          
        })
    })

    //checkout total quantity in header
    // function tolalQty(){
    //     let tolQuantity = 0;
    //     cart.forEach((item) => {
    //         tolQuantity += item.quantity;
    //     });
    // document.querySelector(".js-checkout-quantity").innerHTML = `${tolQuantity} items`;

    // }
    // tolalQty();
    renderCheckoutHeader();

    //code for update button
    document.querySelectorAll(".js-update-quantity-link").forEach((updateLink) => {
        //debugger
        updateLink.addEventListener("click", () => {
            const ProductId = updateLink.dataset.productId;
            const container = document.querySelector(`.js-cart-container-${ProductId}`);
            container.classList.add("is-editing-quantity");
        })
    })

    //code for save button link

    document.querySelectorAll(".js-save-quantity-link").forEach((saveLink) => {
        const productId = saveLink.dataset.productqtyId;

        saveLink.addEventListener("click", () => {
            //remove update class
            let remov = document.querySelector(`.js-cart-container-${productId}`);
            remov.classList.remove("is-editing-quantity");    
        
            let inputBox = document.querySelector(`.js-quantity-input-${productId}`).value;
            let newQuantity = Number(inputBox);
        
            updateQuantity(productId,newQuantity);
            //change innerHTML of quantity
            let quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);
            quantityLabel.innerHTML = newQuantity;
          
            //change innerHTML of checkout tol item in head section
            renderCheckoutHeader();
            document.querySelector(`.js-quantity-input-${productId}`).value = "";
        })
        
        
        //code for input when click enter then save
        let inputEnter = document.querySelector(`.js-quantity-input-${productId}`)
        inputEnter.addEventListener("keydown", (event) => {
            
            if(event.key === "Enter"){
                
                let remov = document.querySelector(`.js-cart-container-${productId}`);
                remov.classList.remove("is-editing-quantity");    
            
                let inputBox = document.querySelector(`.js-quantity-input-${productId}`).value;
                let newQuantity = Number(inputBox);
            
                updateQuantity(productId,newQuantity);
                //change innerHTML of quantity
                let quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);
                quantityLabel.innerHTML = newQuantity;

                //change innerHTML of checkout tol item in head section
                renderCheckoutHeader();
                document.querySelector(`.js-quantity-input-${productId}`).value = "";
            }
            
        })
    })

    //code for shipping cost
    document.querySelectorAll(".js-delivery-option").forEach((element) => {
        element.addEventListener("click", () => {
            const {productId, deliveryOptionsId} = element.dataset;
            updateDeliveryOption(productId, deliveryOptionsId);
            renderOrderSummary();
            renderPaymentSummary();
        })
    })
}
