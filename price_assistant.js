// Coding Challenge 00

// Code goes here
const product = "Bennysburger"
let costperunit= 3.00
let baseprice= 7.00
let discrate=.10
let salestax=.05
const fixedmonthlycost= 1500
//Pricing and profit
let discprice= baseprice*(1-discrate)
let salesprice= discprice*(1+salestax)
let profitperunit= salesprice-costperunit
let breakevenunits= Math.ceil(fixedmonthlycost/profitperunit)
let isprofitable= profitperunit>0
//outputs
console.log('product:', product)
console.log('discprice(before tax): $'+ discprice.toFixed(2));
console.log('salesprice(after tax): $'+ salesprice.toFixed(2));
console.log('profitperunit: $'+ profitperunit.toFixed(2));
console.log('breakevenunits:', breakevenunits);
console.log('isprofitable:', isprofitable);