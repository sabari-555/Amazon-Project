import { cart, removeFromCart, updateQuantity, updateDeliveryOption} from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {deliveryOptions} from "../data/deliveryOptions.js";

function renderOrderSummary() {

    let cartSummaryHTML = '';
    cart.forEach((cartItem) => {
        const productId = cartItem.productId;

        let matchingProduct;
        products.forEach((product) => {
            if(productId === product.id){
                matchingProduct = product
            }
        })
        
        const deliveryOptionId = cartItem.deliveryOptionsId;
        let deliveryOption;
        deliveryOptions.forEach((option) => {
            if(option.id === deliveryOptionId){
                deliveryOption = option;
            }
        })
        const today = dayjs();
        let deliveryDate = today.add(deliveryOption.deliveryDate, 'days');
        const deliveryString =  deliveryDate.format("dddd, MMMM D");

        cartSummaryHTML += `
        <div id="cart-container" class="cart-item-container js-cart-container-${matchingProduct.id}">
            <div class="delivery-date">
                Delivery date: ${deliveryString}
            </div>

            <div class="cart-item-details-grid">
                <img class="product-image"
                src="${matchingProduct.image}">

                <div class="cart-item-details">
                    <div class="product-name">
                        ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                        $${formatCurrency(matchingProduct.priceCents)}
                    </div>
                    <div class="product-quantity">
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
                        <span class="delete-quantity-link link-primary js-delete-quantity-link" 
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
                    <div class="delivery-option js-delivery-option"
                        data-product-id="${matchingProduct.id}"
                        data-delivery-options-id="${deliveryOption.id}">
                        <input type="radio"
                        ${isChecked ? 'checked' : ''}
                        class="delivery-option-input"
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
            let container = document.querySelector(`.js-cart-container-${productId}`);
            container.remove();
            tolalQty();
        })
    })

    //checkout total quantity
    function tolalQty(){
        let tolQuantity = 0;
        cart.forEach((item) => {
            tolQuantity += item.quantity;
        });
    document.querySelector(".js-checkout-quantity").innerHTML = `${tolQuantity} items`;

    }
    tolalQty();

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
            tolalQty();
        
        })
        
        //code for input when click enter then save
        let inputEnter = document.querySelector(`.js-quantity-input-${productId}`)
        inputEnter.addEventListener("keydown", (event) => {
            console.log(event);
            if(event.key === "Enter"){
                console.log("hi")
                let remov = document.querySelector(`.js-cart-container-${productId}`);
                remov.classList.remove("is-editing-quantity");    
            
                let inputBox = document.querySelector(`.js-quantity-input-${productId}`).value;
                let newQuantity = Number(inputBox);
            
                updateQuantity(productId,newQuantity);
                //change innerHTML of quantity
                let quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);
                quantityLabel.innerHTML = newQuantity;

                //change innerHTML of checkout tol item in head section
                tolalQty();
            }
        })
    })

    document.querySelectorAll(".js-delivery-option").forEach((element) => {
        element.addEventListener("click", () => {
            const {productId, deliveryOptionsId} = element.dataset;
            updateDeliveryOption(productId, deliveryOptionsId);
            renderOrderSummary();
        })
    })
}
renderOrderSummary()