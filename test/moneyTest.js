import {formatCurrency} from "../scripts/utils/money.js";

//basic test case
console.log("Convert cents into Doller")
if (formatCurrency(2095) === '20.95') {
    console.log("Passed");
} else {
    console.log("Failed");
}

//edge test case //edge means triky sutuation
console.log("Rounds the nearest number")
console.log("test case 1:")
if(formatCurrency(2000.5) === '20.01'){
    console.log("Passed");
} else{
    console.log("Failed");
}

console.log("test case 2:")
if(formatCurrency(2000.4) === "20.00"){
    console.log("Passed");
} else {
    console.log("Failed");
}

console.log("Works with 0")
if(formatCurrency(0) === '0.00'){
    console.log("Passed");
} else{
    console.log("Failed");
}

