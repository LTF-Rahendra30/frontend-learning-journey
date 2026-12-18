
// ----- FETCH -------
/* fetch('https://www.omdbapi.com?apikey=dca61bcc&s=dilan')
    .then(response => response.json())
    .then(response => console.log(response)) */

// ==== Promise =====
// Object yg merepresentasikan keberhasilan / kegagalan proses asynchronus dimasa yg akan datang
// janji (terpenuhi / gagal terpenuhi)
// State (fulfiled / rejected / pending)

// ==== callback ====
/* 
1. resolve() => Ketika terpenuhi, ada aksi ada then() 
2. reject() => ketika gagal terpenuhi, ada aksi catch()
3. finally() => Saat pending

*/

// ==== Simple Promise ====
let ditepati = true;
const promise1 = new Promise((resolve,reject) => {
    if(ditepati) resolve('Janji ditepati');
    else reject('Tidak ditepati');
});

// --- Specificly get response ---
// promise1
//     // If successed
//     .then(response => console.log('OK' + response)
//     )
//     // If Filed
//     .catch(response => console.log('Gagal' + response)
//     )

// ---- Example 2 ----
let ditepati2 = true;
const promise2 = new Promise((resolve,reject) => {
    if(ditepati2){
        setTimeout(() => {
            resolve('Ditepati setelah beberapa waktu')
        },1000);
    } else{
        setTimeout(() => {
            reject('Tidak ditepati setelah beberapa waktu')
        },1000);
    }
});

console.log('Start');
// console.log(promise2.then(() => console.log(promise2)));
promise2
    .finally(() => console.log('Selesai menunggu')
    )
    // If successed
    .then(response => console.log('OK ' + response)
    )
    // If Filed
    .catch(response => console.log('Gagal ' + response)
    )
console.log('End');
