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



// ---- RETURN VALUE IN THE FUNCTON -------
function coba(){
    return ['one','two'];
}

const [A,B] = coba();
console.log(A); // one


// ===== DESTRUCTURING AND REST PARAMETER ====
const [x,...values] = [1,2,3,4,5,6,7,8,9];
console.log(x); // 1
console.log(values);
/* [
  2, 3, 4, 5,
  6, 7, 8, 9
]
 */

