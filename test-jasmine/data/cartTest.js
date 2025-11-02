import { cart, loadFromStorage } from "../../data/cart.js";

//unit test
describe("Test Suite : addToCart", () => {
    it("Add an existing product to the cart", () => {
        spyOn(localStorage, "setItem");


        spyOn(localStorage, "getItem").and.callFake(() => {
            return JSON.stringify([ {
                productId : 'e43638ce-6aa0-4b85-27f-e1d07eb678c6',
                quantity : 1,
                deliveryOptionsId : '1'
                }
            ]);
        })
        loadFromStorage();

         addToCart('e43638ce-6aa0-4b85-27f-e1d07eb678c6');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(2);
    });

    it("Adds new product to the cart", () => {
        spyOn(localStorage, "setItem");

        spyOn(localStorage, "getItem").and.callFake(() => {
            return JSON.stringify([]);
        })
        loadFromStorage();

        addToCart('e43638ce-6aa0-4b85-27f-e1d07eb678c6');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);
    })
})

// this code is for the addToCart without selected quantity
function addToCart(productId) {
            
    let matchingItem;
    cart.forEach((cartItem) => {
        if(productId === cartItem.productId){
            matchingItem = cartItem;
        }
    })
    
    if(matchingItem){
        matchingItem.quantity += 1;
    } else{
        cart.push({
            productId: productId,
            quantity : 1,
            deliveryOptionsId : '1'
        })
    }
}