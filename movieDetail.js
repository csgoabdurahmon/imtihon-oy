const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get("id");

let movie = null;

const heroElement = document.getElementById("hero-banner");
const heroInner = document.querySelector(".hero__inner");

async function getMovies() {
  try {
    const res = await fetch(`https://api.imdbapi.dev/titles/${movieId}`);

    const data = await res.json();

    movie = data;
  } catch (err) {
    console.log(err.message);
  } finally {
    console.log("request ended");
    heroElement.style.background = `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("${movie?.primaryImage?.url}") no-repeat center / cover`;
    render(movie, heroInner);
    console.log(movie);
  }
}

getMovies();

function render(movie, inner) {
  inner.innerHTML = `
          <div class="">
            <h1 class="hero__title">${movie?.primaryTitle}</h1>
            <p class="movie-detail-text">${movie?.plot}</p>
            <button class="hero__btn">Watch Now</button>
          </div>
    `;
}
