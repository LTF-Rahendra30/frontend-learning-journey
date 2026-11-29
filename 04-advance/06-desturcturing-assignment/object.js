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