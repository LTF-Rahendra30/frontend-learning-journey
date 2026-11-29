// DESTRUCTURING ARRAY 

const peapole = ['bob','andrew','joko'];

// const [one,two,thre] = peapole;
// console.log(one);
// console.log(two);

// Skippinng item
const [one, ,thre] = peapole;
console.log(one);
console.log(thre);
// bob
// joko

// ---- Swap items ---

let a = 1;
let b = 2;
console.log(a); //1
console.log(b); //2

[a,b] = [b,a];
console.log(a); //2
console.log(b); //1
