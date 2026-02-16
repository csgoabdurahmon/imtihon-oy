const list = document.querySelector(".movies__list");

async function getMovies() {
  try {
    const res = await fetch("https://api.imdbapi.dev/titles");

    const data = await res.json();

    render(data?.titles, list);
  } catch (err) {
    console.log(err.message);
  } finally {
    console.log("request ended");
  }
}

function render(array, list) {
  list.innerHTML = "";

  array.forEach((el) => {
    list.innerHTML += `
    <li class="movies__item">
<a href="./movieDetail.html?id=${el.id}" class="movie-card__link">
           <img
                src="${el?.primaryImage?.url}"
                alt=""
                class="movies__img"
            />
        </a>
    </li>
        `;
  });
}

getMovies();
