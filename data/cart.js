export let cart;

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart"));
  if(!cart) {
  cart = [{
    productId : "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity : 2,
    deliveryOptionsId : '1'
    },{
        productId : "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity : 1,
        deliveryOptionsId : '2'
    }];
  }
}
loadFromStorage();

export function renderLocalstr(){
  localStorage.setItem("cart",JSON.stringify(cart));

}
export function addToCart(productId){
    let matchingItem;
    cart.forEach((cartItem) => {
      if(productId === cartItem.productId){
        matchingItem = cartItem;
      }
    })
    
    const selectElement = document.querySelector(`.js-quantity-selector-${productId}`);
    const selectedQty = Number(selectElement.value);
    if(matchingItem){
      matchingItem.quantity += selectedQty;
    } else{
      cart.push({
        productId: productId,
        quantity : selectedQty,
        deliveryOptionsId : '1'
      })  
    }
    renderLocalstr();
  }

export function removeFromCart(productId) {
  let newCart = [];

  cart.forEach((cartItem) => {
    if(cartItem.productId != productId) {
      newCart.push(cartItem);
    }
  })
  cart = newCart;
  renderLocalstr();
}
export function updateQuantity(productId,newQuantity) {
  let matchingItem;
  cart.forEach((item) => {
    if(item.productId === productId){
      matchingItem = item;
    }
  })
  matchingItem.quantity = newQuantity;
  renderLocalstr();
}

export function updateDeliveryOption(productId, deliveryOptionsId) {
  let matchingItem;
    cart.forEach((cartItem) => {
      if(productId === cartItem.productId){
        matchingItem = cartItem;
      }
    });
    
    if(!matchingItem){
      return
    }
    matchingItem.deliveryOptionsId = deliveryOptionsId;
    renderLocalstr();
}


export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    xhr.response;
    console.log("load Cart");

    fun();
  })

  xhr.open('GET', 'https://supersimplebackend.dev/products');
  xhr.send();
}

export async function loadCartFetch() {
  
  const response = await fetch('https://supersimplebackend.dev/products');
  const text = await response.text();
  console.log(text);
  return text;

}

loadCartFetch();