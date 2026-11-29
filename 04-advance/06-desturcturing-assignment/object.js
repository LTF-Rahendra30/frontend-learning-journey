// ====== DESTRUCTURING OBJECT =======

// const person = {
//     name: "Bob",
//     age: 11
// }

// const {name,age} = person;
// console.log(name);

// Assignnment without object declaration

({name, age } = {name: "Bob",age: 11});
console.log(name);
console.log(age);

// Bob
// 11


// ===== DEFAULT VALUE ====
const person2 = {
    name: "jack",
    age: 111,
    email: "jackTheBowl@mail"
}
const {name2: n,age2: u,email: e = 'default@mail'} = person2;
console.log(e);
// jackTheBowl@mail


// ===== REST PARAMS =====
const person3 = {
    name: "jack",
    age: 111,
    email: "jackTheBowl@mail"
}

const {name: name3, ...values3} = person3;
console.log(name3);
console.log(values3);
/* 
jack
{ age: 111, email: 'jackTheBowl@mail' } 
 */

// ===== GET FIELD IN THE OBJECT AFTER SEND AS PARAMS FOR THE FUNCTION ========
const person4 = {
    id: 123,
    name: "jack",
    age: 111,
    email: "jackTheBowl@mail"
}


function getIdPerson({ id }){
    return id;
}
console.log(getIdPerson(person4)); // 123
