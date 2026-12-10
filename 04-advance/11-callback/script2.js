// ==== Synchronus CALLBACK =======

// function hello(name){
//     console.log(`Helo ${name}`);
    
// }

function showMsg(callback){
    const name = 'Bob';
    callback(name);
}

showMsg(name => console.log(`Helo ${name}`)
) // Helo Bob