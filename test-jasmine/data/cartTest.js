import { cart, loadFromStorage, removeFromCart, updateDeliveryOption } from "../../data/cart.js";

//unit test
describe("Test Suite : addToCart", () => {
    beforeEach(() => {
        spyOn(localStorage, "setItem");
    })
    it("Add an existing product to the cart", () => {
        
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

describe("Test suite : removeFromCart", () => {
    beforeEach(() => {
        spyOn(localStorage, "setItem");
    })

    it("Remove a productId that is not in cart", () => {
        
        spyOn(localStorage, "getItem").and.callFake(() => {
           return JSON.stringify([{
                productId : 'e43638ce-6aa0-4b85-27f-e1d07eb678c6',
                quantity : 1,
                deliveryOptionsId : '1'
           }])
        })
        loadFromStorage();
        
        removeFromCart("e43638ce-6aa0-4b85-27f-e1d07eb678c6");
        expect(cart.length).toEqual(0);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith("cart", JSON.stringify([]));
    });

    it("Does nothing if the product is not in the cart", () => {
        spyOn(localStorage, "getItem").and.callFake(() => {
           return JSON.stringify([{
                productId : 'e43638ce-6aa0-4b85-27f-e1d07eb678c6',
                quantity : 1,
                deliveryOptionsId : '1'
           }])
        })
        loadFromStorage();

        removeFromCart("does-not-exist");
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual("e43638ce-6aa0-4b85-27f-e1d07eb678c6");
        expect(cart[0].quantity).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith("cart", JSON.stringify([{
            productId : 'e43638ce-6aa0-4b85-27f-e1d07eb678c6',
            quantity : 1,
            deliveryOptionsId : '1'
        }]))
    })
})

describe("Test suite : updateDeliveryOption", () => {
    beforeEach(() => {
        spyOn(localStorage, "setItem");
    })
    
    it("update the delivery option", () => {
        spyOn(localStorage, "getItem").and.callFake( () => {
            return JSON.stringify([{
                productId : 'e43638ce-6aa0-4b85-27f-e1d07eb678c6',
                quantity : 1,
                deliveryOptionsId : '1'
            }])
        })
        loadFromStorage();
        
        updateDeliveryOption("e43638ce-6aa0-4b85-27f-e1d07eb678c6", "3");
        expect(cart[0].deliveryOptionsId).toEqual("3");
        expect(cart[0].productId).toEqual("e43638ce-6aa0-4b85-27f-e1d07eb678c6");
        expect(cart[0].quantity).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith("cart", JSON.stringify([{
            productId : 'e43638ce-6aa0-4b85-27f-e1d07eb678c6',
            quantity : 1,
            deliveryOptionsId : '3'
        }]))


    })

    it("Does nothing if the product is not in cart", () => {
        spyOn(localStorage, "getItem").and.callFake(() => {
            return JSON.stringify([{
                productId : "e43638ce-6aa0-4b85-27f-e1d07eb678c6",
                quantity : 1,
                deliveryOptionsId : "1"
            }])
        })
        loadFromStorage();

        updateDeliveryOption("does-not-exist","1");

        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);
        expect(cart[0].deliveryOptionsId).toEqual("1");
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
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