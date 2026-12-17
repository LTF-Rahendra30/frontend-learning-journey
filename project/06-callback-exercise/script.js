// ===== AJAX Request with JQuery ======
$.ajax({
    url: 'https://www.omdbapi.com?apikey=dca61bcc&s=naruto',
    success: results => {
        const movies = results.Search;
        let cards = '';
        movies.forEach(m => {
            cards += `<div class="col-md-4 my-5">
                        <section class="card">
                            <img src="${m.Poster}" class="card-img-top" alt="...">
                            <div class="card-body">
                                <h4 class="card-title">${m.Title}</h4>
                                <h6 class="card-subtitle mb-2 text-muted">${m.Year}</h6>
                                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the
                                    cards content.</p>
                                <a href="#" class="btn-solid theme-primary" data-toggle="modal" data-target="#movieDetailModal">Show Details</a>
                            </div>
                        </section>
                    </div>`;
        });
        $('.movie-container').html(cards);
    },
    error: (e) => {
        console.log(e.responseText);
        
    }
})