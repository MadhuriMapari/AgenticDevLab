function calculateTotal(amount,taxRate){
    return amount +(amount *taxRate);
}
const total = calculateTotal(100,0.17)
console.log("total:",total);