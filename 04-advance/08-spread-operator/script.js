// ----- SPREAD OPERATORS -----------


const person = ['Andrew','Bob','Coky'];
console.log(...person); // Andrew Bob Coky

// ----- COMBINE TWO ARRAY -----
const animals = ['cat','dog','cow'];

const creature = [...person,...animals];
console.log(creature);
// [ 'Andrew', 'Bob', 'Coky', 'cat', 'dog', 'cow' ]



// ----- COPY ARRAY ------- 
const person2 = [...person, 'Dedi', 'Queen']
console.log(person2);
// [ 'Andrew', 'Bob', 'Coky', 'Dedi', 'Queen' ]



// ---- Get Html Element ----

const liPerson = document.querySelectorAll('li');
const prsn = [...liPerson].map( m => m.textContent)
// ['Boby','Adam','Coky','Andrew']