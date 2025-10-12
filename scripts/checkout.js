import { cart, removeFromCart, updateQuantity} from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

let cartSummaryHTML = '';
cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct;
    products.forEach((product) => {
        if(productId === product.id){
            matchingProduct = product
        }
    })
    
    cartSummaryHTML += `
    <div id="cart-container" class="cart-item-container js-cart-container-${matchingProduct.id}">
        <div class="delivery-date">
            Delivery date: Tuesday, June 21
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
            <div class="delivery-option">
                <input type="radio" checked
                class="delivery-option-input"
                name="delivery-option-${matchingProduct.id}">
                <div>
                <div class="delivery-option-date">
                    Tuesday, June 21
                </div>
                <div class="delivery-option-price">
                    FREE Shipping
                </div>
                </div>
            </div>
            <div class="delivery-option">
                <input type="radio"
                class="delivery-option-input"
                name="delivery-option-${matchingProduct.id}">
                <div>
                <div class="delivery-option-date">
                    Wednesday, June 15
                </div>
                <div class="delivery-option-price">
                    $4.99 - Shipping
                </div>
                </div>
            </div>
            <div class="delivery-option">
                <input type="radio"
                class="delivery-option-input"
                name="delivery-option-${matchingProduct.id}">
                <div>
                <div class="delivery-option-date">
                    Monday, June 13
                </div>
                <div class="delivery-option-price">
                    $9.99 - Shipping
                </div>
                </div>
            </div>
            </div>
        </div>
    </div>
    `;
})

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

