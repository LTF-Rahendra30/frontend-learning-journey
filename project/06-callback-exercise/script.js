// ===== AJAX Request with JQuery ======
$.ajax({
    url: 'https://www.omdbapi.com?apikey=dca61bcc&s=avengers',
    success: results => {
        const movies = results.Search;
        console.log(movies);
        
    },
    error: (e) => {
        console.log(e.responseText);
        
    }
})