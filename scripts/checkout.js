import { renderOrderSummary } from "./checkout/order-summary.js";
import { renderPaymentSummary } from "./checkout/payment-summary.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart,loadCartFetch } from "../data/cart.js";
//import '../data/cart-class.js';
//import '../data/car.js';
//import '../data/backEnd.js';

async function loadPage() {
    
    try {
        //throw "error1";

        await loadProductsFetch();

        /*
        await new Promise((resolve, reject) => {
            //throw "error3";
            loadCart(() => {
                //reject("error5")
                resolve();
            });
        })
        */
       await loadCartFetch();
    } catch(error) {
        console.log("Unexpected error. please try again later");
    }
    
    renderOrderSummary();
    renderPaymentSummary();
}
loadPage()

/*
//Promise has another feature, we can run multiple promise using .all([])
Promise.all([
    // new Promise((resolve) => {
    //     loadProducts(() => {
    //         resolve();
    //     })
    // }),

    loadProductsFetch(),
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })
]).then((value, result) => {
    //console.log(value, result);
    renderOrderSummary();
    renderPaymentSummary();
})
*/

//instead of using callBack we use Promise
/*
new Promise((resolve) => {
    loadProducts(() => {
        resolve("value1");
    })
}).then((value) => {
    console.log(value);
    return new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })
}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
})
*/

//same code above using callBack, then drawBack of cb is multiple CB have nested code
//it may cause error so we use promise

/*
loadProducts(() => {
    loadCart(() => {
        renderOrderSummary();
        renderPaymentSummary();
    })
});
*/
