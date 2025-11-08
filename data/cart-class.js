class Cart{
    cartItems;
    //the above line is shortcut for write the undefined
    #localStorageKey = undefined;

    constructor (localStrogeKey) {
        this.#localStorageKey = localStrogeKey;
        this.#loadFromStorage();
    };


    #loadFromStorage() {
            this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));
            if (!this.cartItems) {
                this.cartItems = [{
                    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                    quantity: 2,
                    deliveryOptionsId: '1'
                }, {
                    productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                    quantity: 1,
                    deliveryOptionsId: '2'
                }];
            }
    };

    renderLocalstr() {
            localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    };

    addToCart(productId) {
            let matchingItem;
            this.cartItems.forEach((cartItem) => {
                if (productId === cartItem.productId) {
                    matchingItem = cartItem;
                }
            })

            const selectElement = document.querySelector(`.js-quantity-selector-${productId}`);
            let selectedQty = 1;
            
            
            if(selectElement){
                selectedQty = Number(selectElement.value);
            }
            
            if (matchingItem) {
                matchingItem.quantity += selectedQty;
            } else {
                this.cartItems.push({
                    productId: productId,
                    quantity: selectedQty,
                    deliveryOptionsId: '1'
                })
            }
            this.renderLocalstr();
    };

    removeFromCart(productId) {
            let newCart = [];

            this.cartItems.forEach((cartItem) => {
                if (cartItem.productId != productId) {
                    newCart.push(cartItem);
                }
            })
            this.cartItems = newCart;
            this.renderLocalstr();
    };

    updateQuantity(productId, newQuantity) {
            let matchingItem;
            this.cartItems.forEach((item) => {
                if (item.productId === productId) {
                    matchingItem = item;
                }
            })
            matchingItem.quantity = newQuantity;
            this.renderLocalstr();
    };

    updateDeliveryOption(productId, deliveryOptionsId) {
            let matchingItem;
            this.cartItems.forEach((cartItem) => {
                if (productId === cartItem.productId) {
                    matchingItem = cartItem;
                }
            });

            if (!matchingItem) {
                return
            }
            matchingItem.deliveryOptionsId = deliveryOptionsId;
            this.renderLocalstr();
    };
}



const cart = new Cart("cart-oop");
const businessCart = new Cart("cart-business");


console.log(cart);
console.log(businessCart);


