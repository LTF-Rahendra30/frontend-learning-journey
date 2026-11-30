
// Destructuring function agrs

const person1 = {
    name: 'Boby',
    age: 11,
    email: 'bob@jomok.com'
}

// function makePerson(name,age){
//     return `Helo, my name ${name}, my age ${age}`
// }

// console.log(makePerson(person1.name,person1.age));
// // Helo, my name Boby, my age 11




// Destructuring right here
function makePerson( {name,age} ){
    return `Helo, my name ${name}, my age ${age}`
}
console.log(makePerson(person1));
// Helo, my name Boby, my age 11
