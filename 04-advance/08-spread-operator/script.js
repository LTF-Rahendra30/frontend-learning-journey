// ----- SPREAD OPERATORS -----------


const person = ['Andrew','Bob','Coky'];
console.log(...person); // Andrew Bob Coky

// ----- COMBINE TWO ARRAY -----
const animals = ['cat','dog','cow'];

const creature = [...person,...animals];
console.log(creature);
// [ 'Andrew', 'Bob', 'Coky', 'cat', 'dog', 'cow' ]
