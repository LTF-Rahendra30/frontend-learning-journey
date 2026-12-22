// // ===== HENDLE INPUT SEARCH ======
// $('.search-btn').on('click', function() {

//     // ===== AJAX Request with JQuery ======
//     $.ajax({
//         url: 'https://www.omdbapi.com?apikey=dca61bcc&s=' + $('.input-keyword').val(),
//         success: results => {
//             const movies = results.Search;
//             let cards = '';
//             movies.forEach(m => {
//                 cards += showCards(m);
//             });
//             $('.movie-container').html(cards);
    
//             // ========== Hendle show detail click ==========
//             $('.modal-detail-btn').on('click', function() {
//                 $.ajax({
//                     url: 'https://www.omdbapi.com?apikey=dca61bcc&i=' + $(this).data('imdbid'),
//                     success: m => {
//                         const movieDetails = showMoviesDetail(m);
    
//                         $('.modal-body').html(movieDetails);
//                     },
    
//                     error: (e) => {
//                         console.log(e.responseText);
            
//                     }
    
//                 })
//             });
//         },
//         error: (e) => {
//             console.log(e.responseText);
            
//         }
//     })
// })

// ======== FETCH VERSION =======
const searchBtn = document.querySelector('.search-btn');
searchBtn.addEventListener('click', function(){
    // ---- Get Search input value ----
    const inputValue = document.querySelector('.input-keyword');

    fetch('https://www.omdbapi.com?apikey=dca61bcc&s=' + inputValue.value)
        .then(response => response.json())
        .then(response => {
            const movies = response.Search;
            let cards = '';
            movies.forEach(m => cards += showCards(m));

            const movieContainer = document.querySelector('.movie-container');
            movieContainer.innerHTML = cards;

            // ----- Hendle show detail click  -----
            const modalDetailsBtn = document.querySelectorAll('.modal-detail-btn');
            modalDetailsBtn.forEach(btn => {
                btn.addEventListener('click', function() {
                    const imdbId = this.dataset.imdbid;
                    
                    // ----  Get Movie Details through fetch ----
                    fetch('https://www.omdbapi.com?apikey=dca61bcc&i=' + imdbId)
                        .then(response => response.json())
                        .then(movie => {
                            const movieDetail = showMoviesDetail(movie);

                            // ---- Add to  html ----
                            const modalBody = document.querySelector('.modal-body');
                            modalBody.innerHTML = movieDetail;

                        })
                    
                });
            });
        });
});



function showCards(m){
    return `<div class="col-md-4 my-5">
                <section class="card">
                    <img src="${m.Poster}" class="card-img-top" alt="...">
                    <div class="card-body">
                        <h4 class="card-title">${m.Title}</h4>
                        <h6 class="card-subtitle mb-2 text-muted">${m.Year}</h6>
                        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the
                            cards content.</p>
                        <a href="#" class="btn-solid theme-primary modal-detail-btn" data-toggle="modal" data-target="#movieDetailModal" data-imdbid="${m.imdbID}">Show Details</a>
                    </div>
                </section>
            </div>`
}

function showMoviesDetail(m){
    return `<div class="container-fluid">
                <div class="row">
                    <div class="col-md-3">
                        <img src="${m.Poster}" alt="" class="img-fluid">
                    </div>
                    <div class="col-md">
                        <ul class="list-group">
                            <li class="list-group-item">${m.Title} ${m.Year}</li>
                            <li class="list-group-item"><strong>Director: </strong> ${m.Director}</li>
                            <li class="list-group-item"><strong>Actors: </strong> ${m.Actors}</li>
                            <li class="list-group-item"><strong>Writer: </strong> ${m.Writer}</li>
                            <li class="list-group-item"><strong>Plot: </strong>${m.Plot}</li>
                        </ul>
                    </div>
                </div>
            </div>`;
}