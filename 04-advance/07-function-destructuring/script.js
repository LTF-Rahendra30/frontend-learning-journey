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