// ====== DESTRUCTURING =========

function additionMultiplication(a,b){
    return [a + b, a * b];
}

// const addition = additionMultiplication(2,3)[0];
// console.log(addition);


const [addition, multiplication] = additionMultiplication(10,30);
console.log(addition);
console.log(multiplication);
/* 
40
300 */


// ---- MORE COMPLEX ----
function calculation(a,b){
    return [a + b, a - b, a * b, a / b];
}

// const [addition2, subtraction, multiplication2, devison] = calculation(10, 2)
// console.log(addition2);
// console.log(subtraction);
/* 
12
8
*/



// ----- Make to better ----- 
function calculationBetter(a,b){
    return {
        addition: a + b, 
        subtraction: a - b,
        multiplication: a * b,
        devison: a / b
    }
}

const {addition2, subtraction, multiplication2, devison} = calculationBetter(10, 2);
console.log(addition2);
console.log(subtraction);
console.log(devison);