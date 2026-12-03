
//  --- Simple example ----
function myFunc(a,b,...myAgrs){
    return `a = ${a} , b = ${b}. myAgrs = ${myAgrs}`
}

console.log(myFunc(1,2,3,4,5));
// a = 1 , b = 2. myAgrs = 3,4,5



// Calculation

function calculation(...number){
    // let total = 0;
    // for(const a of number){
    //     total += a;
    // }
    // return total;

    return number.reduce((a,b) => a + b ,0);

}
console.log(calculation(1,2,3,4,5,6,7,8,9,10));
// 55



// ====== ARRAY DESTRUCTURING ======
const peapole = ['Andrew','jack','Bob','Marley'];
const [ketua,wakil,...anggota] = peapole;
// Ketua = Andrew
// Wakil = jack
// Anggota = 'Bob','Marley'



// ====== FILTERING ======
function filterBy(type,...values){
    return values.filter(v => typeof v === type);
}

console.log(filterBy('number',1,2,'Bob', false,undefined));
