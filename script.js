// ================== Movie Data ==================
const movies = [
  {
    id: 1,
    title: "OG",
    genre: "Action",
    platform: "Netflix",
    rating: 8.1,
    popularity: 100,
    latestEpisode: "Movie",
    image: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/they-call-him-og-et00456215-1758290829.jpg",
    type: "Movie",
    language: "Telugu",
  },
  {
    id: 2,
    title: "Pushpa: The Rise",
    genre: "Action",
    platform: "Netflix",
    rating: 8.1,
    popularity: 100,
    latestEpisode: "Movie",
    image: "https://tse4.mm.bing.net/th/id/OIP.uuvZBuHZ2KX4xNiYuIYRYgHaNK?rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "Movie",
    language: "Telugu",
  },
  {
    id: 3,
    title: "Baahubali: The Beginning",
    genre: "Action",
    platform: "Prime Video",
    rating: 8.2,
    popularity: 98,
    latestEpisode: "Movie",
    image: "https://m.media-amazon.com/images/M/MV5BZTQ3MjU2Y2UtZjI1My00NDc5LWE1OTgtYWZkMmMyMmUxNjkyXkEyXkFqcGdeQXVyODIwMDI1NjM@._V1_.jpg ",
    type: "Movie",
    language: "Telugu",
  },
  {
    id: 4,
    title: "Mirzapur",
    genre: "Thriller",
    platform: "Prime Video",
    rating: 8.4,
    popularity: 85,
    latestEpisode: "Web Series",
    image: "https://th.bing.com/th/id/OIP.TwHm93DY-FPMAp-KiKdQrAHaLH?w=137&h=187&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    type: "Web Series",
    language: "Hindi",
  },
  {
    id: 5,
    title: "Money Heist",
    genre: "Drama",
    platform: "Netflix",
    rating: 8.3,
    popularity: 95,
    latestEpisode: "Web Series",
    image: "https://tse1.mm.bing.net/th/id/OIP.8kHVcYOHZ6I0yYnAOL6mnwHaK-?rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "Web Series",
    language: "English",
  },
  {
    id: 6,
    title: "Cobra",
    genre: "Action",
    platform: "Prime Video",
    rating: 6.3,
    popularity: 40,
    latestEpisode: "Movie",
    image: "https://th.bing.com/th/id/OIP.ril2IyPLuOpYYhsBrtxbHgHaJ4?w=208&h=277&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    type: "Movie",
    language: "Hindi",
  },
  {
    id: 7,
    title: "The Family Man",
    genre: "Thriller",
    platform: "Prime Video",
    rating: 8.6,
    popularity: 75,
    latestEpisode: "Web Series",
    image: "https://i.zoomtventertainment.com/media/Photo_shared_by_Samantha_Akkineni_on_0.jpg",
    type: "Web Series",
    language: "Hindi",
  },
  {
    id: 8,
    title: "Fidaa",
    genre: "Romance",
    platform: "Netflix",
    rating: 7.4,
    popularity: 50,
    latestEpisode: "Movie",
    image: "https://m.media-amazon.com/images/S/pv-target-images/da2c8e10a113baf0aa1a13717894aa37a735e43c093930edb0a3615d3add1df3.jpg",
    type: "Movie",
    language: "Telugu",
  },
  {
    id: 9,
    title: "Eega",
    genre: "Action",
    platform: "Disney+",
    rating: 7.7,
    popularity: 45,
    latestEpisode: "Movie",
    image: "https://tse4.mm.bing.net/th/id/OIP.IJZlmV1UJGT7BfGGl3at9wHaKg?rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "Movie",
    language: "Telugu",
  },
  {
    id: 10,
    title: "Asur",
    genre: "Mystery",
    platform: "Voot",
    rating: 8.3,
    popularity: 30,
    latestEpisode: "Web Series",
    image: "https://media.gqindia.com/wp-content/uploads/2020/03/Asur-1.jpg",
    type: "Web Series",
    language: "Hindi",
  },
  {
    id: 11,
    title: "Vikram",
    genre: "Action",
    platform: "Theater",
    rating: 8.4,
    popularity: 80,
    latestEpisode: "Movie",
    image: "https://cdn.wallpapersafari.com/33/22/C5i26Y.jpg",
    type: "Movie",
    language: "Tamil",
  },
  {
    id: 12,
    title: "Demon Slayer: Kimetsu no Yaiba",
    genre: "Action",
    platform: "Netflix",
    rating: 8.7,
    popularity: 92,
    latestEpisode: "Anime",
    image: "https://assets.pikiran-rakyat.com/crop/0x0:0x0/x/photo/2025/03/06/3759097964.jpg",
    type: "Anime",
    language: "Japanese",
  },
  {
    id: 13,
    title: "Solo Leveling",
    genre: "Action",
    platform: "Crunchyroll",
    rating: 8.5,
    popularity: 90,
    latestEpisode: "Anime",
    image: "https://i.pinimg.com/736x/79/36/da/7936dae2f934776f2e8e8f580be98317.jpg",
    type: "Anime",
    language: "Japanese",
  },
  {
    id: 14,
    title: "Stranger Things",
    genre: "Mystery",
    platform: "Netflix",
    rating: 8.9,
    popularity: 99,
    latestEpisode: "Web Series",
    image: "https://wallpaperaccess.com/full/2080664.jpg",
    language: "English",
  },
  {
    id: 15,
    title: "Breaking Bad",
    genre: "Drama",
    platform: "Netflix",
    rating: 9.5,
    popularity: 98,
    latestEpisode: "Web Series",
    image: "https://tse3.mm.bing.net/th/id/OIP.IjVZWTSd1UcavHSBKA1tAQHaKU?rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "Web Series",
    language: "English",
  },
  {
    id: 16,
    title: "Dark",
    genre: "Mystery",
    platform: "Netflix",
    rating: 8.8,
    popularity: 89,
    latestEpisode: "Web Series",
    image: "https://tse1.mm.bing.net/th/id/OIP.y0RHbYHSjiQsy9bjWnCFtAHaK-?rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "Web Series",
    language: "German",
  },
  {
    id: 17,
    title: "Attack on Titan",
    genre: "Action",
    platform: "Crunchyroll",
    rating: 9.0,
    popularity: 96,
    latestEpisode: "Anime",
    image: "https://wallpapers.com/images/hd/attack-on-titans-4k-main-casts-4ipcyoizvyers4kp.jpg",
    type: "Anime",
    language: "Japanese",
  },
  {
    id: 18,
    title: "Jujutsu Kaisen",
    genre: "Action",
    platform: "Crunchyroll",
    rating: 8.6,
    popularity: 91,
    latestEpisode: "Anime",
    image: "https://tse3.mm.bing.net/th/id/OIP.S6BmFE2meb4c-kTWZn7e5AHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
    type: "Anime",
    language: "Japanese",
  },
  {
    id: 19,
    title: "The Boys",
    genre: "Action",
    platform: "Prime Video",
    rating: 8.7,
    popularity: 93,
    latestEpisode: "Web Series",
    image: "https://image.tmdb.org/t/p/original/9qw7Tg1MBV2zBEL4pxJyGQpxJBF.jpg",
    type: "Web Series",
    language: "English",
  },
  {
    id: 20,
    title: "Wednesday",
    genre: "Comedy",
    platform: "Netflix",
    rating: 8.2,
    popularity: 85,
    latestEpisode: "Web Series",
    image: "https://posterspy.com/wp-content/uploads/2023/01/Wednesday-2.jpg",
    type: "Web Series",
    language: "English",
  },
  {
    id: 21,
    title: "Naruto: Shippuden",
    genre: "Action",
    platform: "Crunchyroll",
    rating: 8.4,
    popularity: 88,
    latestEpisode: "Anime",
    image: "https://wallpapercave.com/wp/wp8840643.png",
    type: "Anime",
    language: "Japanese",
  }
];

// ================== Local Storage ==================
const WATCHLIST_KEY = "movieHiveWatchlist";
let watchlist = JSON.parse(localStorage.getItem(WATCHLIST_KEY)) || [];
let loggedInUser = localStorage.getItem("username") || null;

// ================== DOM ==================
const cardContainer = document.getElementById("cardContainer");
const searchInput = document.getElementById("searchInput");
const watchlistBtn = document.getElementById("watchlistBtn");
const sortSelect = document.getElementById("sortSelect");
const genreSelect = document.getElementById("genreSelect");
const ratingSelect = document.getElementById("ratingSelect");
const typeSelect = document.getElementById("typeSelect");
const languageSelect = document.getElementById("languageSelect");
const platformElements = document.querySelectorAll(".platform");
const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeModal");

// ================== State ==================
let showWatchlistOnly = false;
let activePlatformFilter = null;

// ================== Helpers ==================
function updateWatchlistCount() {
  watchlistBtn.textContent = showWatchlistOnly
    ? "All Movies"
    : `Watchlist (${watchlist.length})`;
}

function isInWatchlist(id) {
  return watchlist.includes(id);
}

function toggleWatchlist(id) {
  if (!loggedInUser) {
    alert("You must log in to add to Watchlist.");
    return;
  }
  const index = watchlist.indexOf(id);
  if (index === -1) watchlist.push(id);
  else watchlist.splice(index, 1);

  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
  updateWatchlistCount();
  renderMovies();
}

function createStarIcon() {
  return `<span style="color: gold">★</span>`;
}

// ================== Rendering ==================
function renderMovies() {
  let filtered = [...movies];

  // Watchlist filter
  if (showWatchlistOnly) filtered = filtered.filter(m => watchlist.includes(m.id));

  // Search filter
  const query = searchInput.value.toLowerCase();
  if (query) filtered = filtered.filter(m => m.title.toLowerCase().includes(query));

  // Genre filter
  if (genreSelect && genreSelect.value !== "All") {
    filtered = filtered.filter(m => m.genre === genreSelect.value);
  }

  // Rating filter
  const minRating = parseFloat(ratingSelect.value);
  if (!isNaN(minRating)) filtered = filtered.filter(m => m.rating >= minRating);

  // Type filter
  if (typeSelect && typeSelect.value !== "All") {
    filtered = filtered.filter(m => m.type === typeSelect.value);
  }

  // Language filter
  if (languageSelect && languageSelect.value !== "All") {
    filtered = filtered.filter(m => m.language === languageSelect.value);
  }

  // Platform filter
  if (activePlatformFilter) {
    filtered = filtered.filter(m => m.platform === activePlatformFilter);
  }

  // Sorting
  if (sortSelect.value === "ratingHighLow") {
    filtered.sort((a,b) => b.rating - a.rating);
  } else if (sortSelect.value === "ratingLowHigh") {
    filtered.sort((a,b) => a.rating - b.rating);
  } else {
    filtered.sort((a,b) => b.popularity - a.popularity);
  }

  // Render cards
  cardContainer.innerHTML = filtered.map(m => {
    const encoded = encodeURIComponent(m.title);
    return `
      <article class="card">
        <a href="og.html?movie=${encoded}">
          <img src="${m.image}" alt="${m.title}">
        </a>
         <div class="card-body">
         <div class="movie-card">
         <a href="og.html?movie=${encoded}">${m.title}</a>
         </div>
          <p>${m.latestEpisode}</p>
          <div class="scores">${createStarIcon()} ${m.rating}</div>
          <button class="watchlist-btn" data-id="${m.id}">
            ${isInWatchlist(m.id) ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>
      </article>
    `;
  }).join("") || "<p>No movies match your criteria.</p>";
}

// ================== Event Listeners ==================
function addEventListeners() {
  searchInput.addEventListener("input", renderMovies);
  sortSelect.addEventListener("change", renderMovies);
  genreSelect.addEventListener("change", renderMovies);
  ratingSelect.addEventListener("change", renderMovies);
  typeSelect.addEventListener("change", renderMovies);
  languageSelect.addEventListener("change", renderMovies);

  // Platform filters
  platformElements.forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("reset")) {
        activePlatformFilter = null;
        platformElements.forEach(b => b.classList.remove("active"));
      } else {
        activePlatformFilter = btn.dataset.platform;
        platformElements.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      }
      renderMovies();
    });
  });

  // Watchlist toggle
  watchlistBtn.addEventListener("click", () => {
    showWatchlistOnly = !showWatchlistOnly;
    updateWatchlistCount();
    renderMovies();
  });

  // Watchlist button in cards
  cardContainer.addEventListener("click", e => {
    if (e.target.classList.contains("watchlist-btn")) {
      toggleWatchlist(Number(e.target.dataset.id));
    }
  });

  // Login modal
  loginBtn.onclick = e => { e.preventDefault(); modal.style.display = "flex"; };
  closeBtn.onclick = () => { modal.style.display = "none"; };
  window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

  // Signup/Login demo form
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.onsubmit = e => {
      e.preventDefault();
      const username = e.target.username.value;
      const email = e.target.email.value;
      const password = e.target.password.value;

      // Just save locally (demo only)
       localStorage.setItem("username", username || email);
       loggedInUser = username || email;


      updateNavbar();
      modal.style.display = "none";
    };
  }
}

function updateNavbar() {
  if (loggedInUser) {
    loginBtn.textContent = "👤 " + loggedInUser + " (Logout)";
    loginBtn.onclick = () => {
      localStorage.removeItem("loggedInUser");
      localStorage.removeItem("username");
      loginBtn.textContent = "Login/Signup";
      loginBtn.onclick = e => { e.preventDefault(); modal.style.display = "flex"; };
    };
  }
}

// ================== Init ==================
function init() {
  updateWatchlistCount();
  renderMovies();
  addEventListeners();
  updateNavbar();
}
init();
