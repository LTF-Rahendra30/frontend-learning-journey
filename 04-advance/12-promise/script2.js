// === PROMISE ALL ======

const film = new Promise(resolve => {
    setTimeout(() => {
        resolve([{
            title: "Dilan",
            actors: ["X", "Y", "Z"]
        }])
    }, 3000);
});

const cuaca = new Promise((resolve) => {
    setTimeout(() => {
        resolve([{
            kota: "Jogja",
            temp: 33,
            kondisi: "Cerah"
        }])
    }, 1000);
});

// film.then((response) => console.log(response))
// cuaca.then((response) => console.log(response))
/* 
[ { kota: 'Jogja', temp: 33, kondisi: 'Cerah' } ] // First
[ { title: 'Dilan', actors: [ 'X', 'Y', 'Z' ] } ] Second
   */

// ==== Promise All ====
Promise.all([film,cuaca])
    .then((response) => {
        const [film,cuaca] = response;
        console.log(film);
        console.log(cuaca);
        
        /* 
        [ { title: 'Dilan', actors: [ 'X', 'Y', 'Z' ] } ]
        [ { kota: 'Jogja', temp: 33, kondisi: 'Cerah' } ]
        */
    })
