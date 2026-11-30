
// Destructuring function agrs

const person1 = {
    name: 'Boby',
    age: 11,
    email: 'bob@jomok.com',
    hobby : ['sleeping', 'running', 'talking with random guy'],
    grade: {
        math: 90,
        science: 87,
        art: 78
    }
}

// function makePerson(name,age){
//     return `Helo, my name ${name}, my age ${age}`
// }

// console.log(makePerson(person1.name,person1.age));
// // Helo, my name Boby, my age 11




// ======== Nested Destructuring right here ========
function makePerson( {name,age, grade: {math,science,art} } ){
    return `Helo, my name ${name}, my age ${age}, btw my Math score is: ${math}`
}
console.log(makePerson(person1));
// Helo, my name Boby, my age 11 w my Math score is: 90
