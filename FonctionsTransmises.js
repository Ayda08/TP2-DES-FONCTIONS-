function calculer(a, b, operation) {
return operation(a, b);
}
console.log(calculer(5,3,function(a,b){
    return a+b;
}));


console.log(calculer(5, 3, (a, b) => a + b));


const difference = (a, b) => a - b;
console.log(calculer(10, 4, difference));
