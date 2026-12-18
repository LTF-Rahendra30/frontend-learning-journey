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

film.then((response) => console.log(response))
cuaca.then((response) => console.log(response))
/* 
[ { kota: 'Jogja', temp: 33, kondisi: 'Cerah' } ] // First
[ { title: 'Dilan', actors: [ 'X', 'Y', 'Z' ] } ] Second
   */