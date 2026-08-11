function calculateTotal(amount,taxRate){
    return amount +(amount *taxRate);
}
const amount  = 100
const  taxRate = 0.17
const total = calculateTotal(amount,taxRate)
console.log("total:",total);