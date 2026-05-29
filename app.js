/**
 * AniPulse - Core JavaScript Controller Engine
 * Features: SPA router, JST timezone scheduler, countdown timers, Watchlist CRUD, Jikan Live Search.
 */

// ==========================================================================
// 1. Core Seed Database (High-fidelity Local Catalog)
// ==========================================================================
const LOCAL_ANIME_DB = [
  {
    id: 1,
    title: "Demon Slayer: Infinity Castle Arc",
    synopsis: "Following the events of the Hashira Training Arc, the Demon Slayer Corps descends into the terrifying Infinity Castle for the final, brutal confrontation against Muzan Kibutsuji and the remaining Upper Rank demons. A masterpiece of high-octane battle sequences, emotional crescendos, and revolutionary animation from studio Ufotable.",
    format: "TV Series",
    status: "airing",
    episodes: 12,
    score: 9.15,
    studio: "ufotable",
    source: "Manga",
    genres: ["Action", "Fantasy", "Historical"],
    broadcast: "Sundays 23:15 JST",
    broadcastDay: 0, // 0 = Sunday
    broadcastTime: "23:15",
    poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80", // Premium dynamic wallpaper representation
    banner: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: true,
    tagline: "The battle inside the Infinity Castle begins now!"
  },
  {
    id: 2,
    title: "Solo Leveling: Season 2 - Arise from the Shadow",
    synopsis: "After surviving the Double Dungeon and ascending as the ultimate Monarch of Shadows, Sung Jinwoo faces even greater threats as cosmic Gates begin tearing open across the globe. Armed with his newly awakened legions of loyal shadow soldiers, he must conquer high-rank dungeons and uncover the true origin of the System.",
    format: "TV Series",
    status: "airing",
    episodes: 12,
    score: 8.86,
    studio: "A-1 Pictures",
    source: "Web Novel",
    genres: ["Action", "Adventure", "Fantasy"],
    broadcast: "Saturdays 23:00 JST",
    broadcastDay: 6, // 6 = Saturday
    broadcastTime: "23:00",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: true,
    tagline: "Rise above the hunters, command the absolute shadows."
  },
  {
    id: 3,
    title: "Kaiju No. 8: Part II",
    synopsis: "Kafka Hibino, a sanitation worker who unexpectedly gained the ability to transform into a high-grade Kaiju, continues his dangerous secret life inside the Anti-Kaiju Defense Force. With growing suspicions among leadership and devastating new colossal monsters attacking Tokyo, Kafka must push his kaiju powers to their absolute absolute limits.",
    format: "TV Series",
    status: "airing",
    episodes: 12,
    score: 8.42,
    studio: "Production I.G",
    source: "Manga",
    genres: ["Action", "Sci-Fi", "Military"],
    broadcast: "Saturdays 23:00 JST",
    broadcastDay: 6, // 6 = Saturday
    broadcastTime: "23:00",
    poster: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: true,
    tagline: "Unleash the ultimate inner monster to protect humanity."
  },
  {
    id: 4,
    title: "Frieren: Beyond Journey's End",
    synopsis: "Elf mage Frieren and her courageous companions have already defeated the Demon King, bringing peace to the land. But as an elf with a near-infinite lifespan, Frieren faces the painful reality of outliving her mortal friends. To understand human emotions and express unspoken regrets, she embarks on a nostalgic pilgrimage across the beautiful fantasy lands.",
    format: "TV Series",
    status: "completed",
    episodes: 28,
    score: 9.39,
    studio: "Madhouse",
    source: "Manga",
    genres: ["Adventure", "Drama", "Fantasy"],
    broadcast: "Fridays 23:00 JST (Completed)",
    broadcastDay: 5,
    broadcastTime: "23:00",
    poster: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1518818419601-72c8673f5852?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: false,
    tagline: "A beautiful, melancholic fantasy epic about time, mortality, and connection."
  },
  {
    id: 5,
    title: "Oshi no Ko: Season 3",
    synopsis: "Following the explosive theatrical adaptation revelations, Aqua Hoshino's intricate, dark plan of vengeance against his biological father enters its ultimate phase. Meanwhile, Ruby Hoshino leads the idol group B-Komachi into the stressful spotlight of super-stardom, risking exposure to the same toxic entertainment underbelly that took their mother.",
    format: "TV Series",
    status: "airing",
    episodes: 11,
    score: 8.74,
    studio: "Doga Kobo",
    source: "Manga",
    genres: ["Drama", "Mystery", "Supernatural"],
    broadcast: "Wednesdays 23:00 JST",
    broadcastDay: 3, // 3 = Wednesday
    broadcastTime: "23:00",
    poster: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: false,
    tagline: "Lies are the most beautiful form of love."
  },
  {
    id: 6,
    title: "Jujutsu Kaisen: Shibuya Incident",
    synopsis: "On October 31st, a colossal, impermeable curtain descends over Tokyo's busy Shibuya ward, trapping thousands of civilians. Modern sorcerers assemble, only to walk directly into the ultimate trap orchestrated by Pseudo-Geto and disaster curses. A brutal, relentless gauntlet begins that will change the jujutsu world forever.",
    format: "TV Series",
    status: "completed",
    episodes: 23,
    score: 8.91,
    studio: "MAPPA",
    source: "Manga",
    genres: ["Action", "Fantasy", "Horror"],
    broadcast: "Thursdays 23:56 JST (Completed)",
    broadcastDay: 4,
    broadcastTime: "23:56",
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: false,
    tagline: "Clash of domains, Shibuya descends into absolute chaos."
  },
  {
    id: 7,
    title: "One Piece",
    synopsis: "Monkey D. Luffy refuses to let anyone stand in his way to becoming King of the Pirates. Accompanied by his loyal Straw Hat crew, Luffy navigates the harsh, mystical waters of the Grand Line, challenging corrupt marine admirals, warlords, and ancient Emperors to locate Gol D. Roger's legendary, ultimate treasure.",
    format: "TV Series",
    status: "airing",
    episodes: 1120,
    score: 8.78,
    studio: "Toei Animation",
    source: "Manga",
    genres: ["Action", "Adventure", "Fantasy"],
    broadcast: "Sundays 09:30 JST",
    broadcastDay: 0, // 0 = Sunday
    broadcastTime: "09:30",
    poster: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1498036882173-b41c28a8ba34?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: false,
    tagline: "Set sail for the ultimate island of dreams!"
  },
  {
    id: 8,
    title: "Chainsaw Man: Reze Movie Arc",
    synopsis: "Denji, the Chainsaw Man, attempts to navigate a fragile peace as a standardized public safety devil hunter. However, his life takes a sudden, highly explosive turn upon meeting a mysterious, endearing girl named Reze in a rainy cafe. Little does Denji know, she harbors a lethal, explosive secret that will threaten the safety of all Devil Hunters.",
    format: "Movie",
    status: "upcoming",
    episodes: 1,
    score: 8.65,
    studio: "MAPPA",
    source: "Manga",
    genres: ["Action", "Horror", "Romance"],
    broadcast: "Saturdays 19:00 JST (Upcoming)",
    broadcastDay: 6,
    broadcastTime: "19:00",
    poster: "https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&auto=format&fit=crop&q=80",
    isSpotlight: false,
    tagline: "An explosive, tragic summer romance sparks into flames."
  }
];

// ==========================================================================
// 2. Global State Managers & Constants
// ==========================================================================
let activeTab = "dashboard";
let watchlist = [];
let countdownInterval = null;
let currentHeroIndex = 0;
let spotlightAnimeList = LOCAL_ANIME_DB.filter(a => a.isSpotlight);
let selectedGenre = "";
let apiSearchCache = {};
let searchDebounceTimeout = null;

const GENRE_COLORS = {
  "Action": "cyan",
  "Adventure": "violet",
  "Fantasy": "gold",
  "Drama": "violet",
  "Sci-Fi": "cyan",
  "Horror": "gold",
  "Mystery": "violet",
  "Supernatural": "cyan",
  "Historical": "gold",
  "Military": "cyan",
  "Romance": "violet"
};

// ==========================================================================
// 3. Timezone Scheduler & Precision Countdown Engine (JST Support)
// ==========================================================================

/**
 * Calculates the exact millisecond time difference from current local time
 * to the next occurring broadcast date based on Japan Standard Time (JST, UTC+9).
 */
function getNextBroadcastDelay(targetDayOfWeek, targetTimeStr) {
  const [targetHour, targetMin] = targetTimeStr.split(":").map(Number);
  
  // Get current UTC timestamp
  const now = new Date();
  const currentUtc = now.getTime() + (now.getTimezoneOffset() * 60000);
  
  // Add 9 hours to find current JST time
  const currentJstTime = new Date(currentUtc + (9 * 3600000));
  
  const currentJstDay = currentJstTime.getDay();
  const currentJstHour = currentJstTime.getHours();
  const currentJstMinute = currentJstTime.getMinutes();
  const currentJstSecond = currentJstTime.getSeconds();
  
  // Calculate day difference to next target weekday
  let daysToGo = targetDayOfWeek - currentJstDay;
  
  if (daysToGo < 0) {
    daysToGo += 7; // Target is next week
  } else if (daysToGo === 0) {
    // Air day is today. Check if the hour has already passed
    if (currentJstHour > targetHour || (currentJstHour === targetHour && currentJstMinute >= targetMin)) {
      daysToGo = 7; // Already aired, next target is next week
    }
  }
  
  // Build exact target Date object in local timezone scale
  const targetJstDate = new Date(currentJstTime);
  targetJstDate.setDate(currentJstTime.getDate() + daysToGo);
  targetJstDate.setHours(targetHour, targetMin, 0, 0);
  
  // Translate target JST date back to original UTC representation
  const targetUtcMs = targetJstDate.getTime() - (9 * 3600000);
  const localTargetDate = new Date(targetUtcMs + (now.getTimezoneOffset() * -60000));
  
  const diffMs = localTargetDate.getTime() - now.getTime();
  return diffMs;
}

/**
 * Formats a raw millisecond difference into a readable clock readout object.
 */
function formatTimeDiff(ms) {
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  return { days, hours, minutes, seconds, expired: false };
}

/**
 * Global ticking countdown processor. Updates all registered visual timers.
 */
function runTimerUpdateTickers() {
  // Update spotlight timers
  const spotlightContainer = document.getElementById("hero-slider-track");
  const spotlightCountdownBlocks = spotlightContainer.querySelectorAll("[data-countdown-target]");
  
  spotlightCountdownBlocks.forEach(block => {
    const day = parseInt(block.getAttribute("data-day"));
    const time = block.getAttribute("data-time");
    const diff = getNextBroadcastDelay(day, time);
    const clock = formatTimeDiff(diff);
    
    if (clock.expired) {
      block.innerHTML = `<span style="font-size: 0.95rem; font-weight: 700; color: var(--accent);">EPISODE AIRING LIVE NOW</span>`;
    } else {
      block.querySelector("[data-val='days']").innerText = String(clock.days).padStart(2, '0');
      block.querySelector("[data-val='hours']").innerText = String(clock.hours).padStart(2, '0');
      block.querySelector("[data-val='minutes']").innerText = String(clock.minutes).padStart(2, '0');
      block.querySelector("[data-val='seconds']").innerText = String(clock.seconds).padStart(2, '0');
    }
  });

  // Update card static timers
  document.querySelectorAll("[data-card-timer]").forEach(el => {
    const day = parseInt(el.getAttribute("data-day"));
    const time = el.getAttribute("data-time");
    const diff = getNextBroadcastDelay(day, time);
    const clock = formatTimeDiff(diff);
    
    if (clock.expired) {
      el.innerText = "Airing Live";
    } else {
      if (clock.days > 0) {
        el.innerText = `${clock.days}d ${clock.hours}h`;
      } else {
        el.innerText = `${clock.hours}h ${clock.minutes}m`;
      }
    }
  });

  // Update active Modal countdown timer
  const modalCountdown = document.getElementById("modal-countdown-timer");
  if (modalCountdown && modalCountdown.style.display !== "none") {
    const day = parseInt(modalCountdown.getAttribute("data-day"));
    const time = modalCountdown.getAttribute("data-time");
    const diff = getNextBroadcastDelay(day, time);
    const clock = formatTimeDiff(diff);
    
    if (clock.expired) {
      modalCountdown.innerHTML = `<span style="font-weight: 700; color: var(--accent);">Currently Broadcasting Live!</span>`;
    } else {
      modalCountdown.innerHTML = `
        <div class="timer-segment">
          <span class="timer-value">${String(clock.days).padStart(2, '0')}</span>
          <span class="timer-label">Days</span>
        </div>
        <div class="timer-divider">:</div>
        <div class="timer-segment">
          <span class="timer-value">${String(clock.hours).padStart(2, '0')}</span>
          <span class="timer-label">Hours</span>
        </div>
        <div class="timer-divider">:</div>
        <div class="timer-segment">
          <span class="timer-value">${String(clock.minutes).padStart(2, '0')}</span>
          <span class="timer-label">Mins</span>
        </div>
        <div class="timer-divider">:</div>
        <div class="timer-segment">
          <span class="timer-value">${String(clock.seconds).padStart(2, '0')}</span>
          <span class="timer-label">Secs</span>
        </div>
      `;
    }
  }
}

// ==========================================================================
// 4. Watchlist Persistence & Data Synchronization
// ==========================================================================

function initWatchlistFromStorage() {
  const data = localStorage.getItem("anipulse_watchlist");
  if (data) {
    watchlist = JSON.parse(data);
  } else {
    // Bootstrap initial sample items to showcase beautiful widgets on first load
    watchlist = [
      { id: 1, watchedEpisodes: [1, 2, 3] },
      { id: 4, watchedEpisodes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }
    ];
    syncWatchlistToStorage();
  }
  updateWatchlistStatsHud();
}

function syncWatchlistToStorage() {
  localStorage.setItem("anipulse_watchlist", JSON.stringify(watchlist));
  updateWatchlistStatsHud();
}

function updateWatchlistStatsHud() {
  const totalShows = watchlist.length;
  let totalWatchedEpisodes = 0;
  let averageCompletion = 0;
  
  watchlist.forEach(item => {
    totalWatchedEpisodes += item.watchedEpisodes.length;
    const anime = findAnimeById(item.id);
    if (anime) {
      averageCompletion += (item.watchedEpisodes.length / anime.episodes) * 100;
    }
  });

  const rate = totalShows > 0 ? Math.round(averageCompletion / totalShows) : 0;

  // DOM Bindings
  document.getElementById("stats-total-shows").innerText = totalShows;
  document.getElementById("stats-total-watched").innerText = totalWatchedEpisodes;
  document.getElementById("stats-completion-rate").innerText = `${rate}%`;
}

function toggleWatchlistStatus(id) {
  const index = watchlist.findIndex(w => w.id === id);
  const anime = findAnimeById(id);
  if (!anime) return false;

  if (index > -1) {
    // Remove
    watchlist.splice(index, 1);
    syncWatchlistToStorage();
    renderWatchlistPage();
    updateModalWatchlistButtonState(id);
    return false;
  } else {
    // Add
    watchlist.push({ id: id, watchedEpisodes: [] });
    syncWatchlistToStorage();
    renderWatchlistPage();
    updateModalWatchlistButtonState(id);
    return true;
  }
}

function isAnimeInWatchlist(id) {
  return watchlist.some(w => w.id === id);
}

function findAnimeById(id) {
  // Check local seed list
  let item = LOCAL_ANIME_DB.find(a => a.id === id);
  if (item) return item;
  
  // Check Jikan search cache
  for (let key in apiSearchCache) {
    const match = apiSearchCache[key].find(a => a.id === id);
    if (match) return match;
  }
  
  return null;
}

// ==========================================================================
// 5. Interface Builders & Card Rendering Engine
// ==========================================================================

/**
 * Creates high-fidelity glassmorphic HTML cards for catalog displays.
 */
function buildAnimeCardHtml(anime) {
  const isAiring = anime.status === "airing";
  const inWatchlist = isAnimeInWatchlist(anime.id);
  const genreTags = anime.genres.slice(0, 3).map(g => `<span class="hover-genre-tag">${g}</span>`).join("");
  
  let countdownBadge = "";
  if (isAiring && anime.broadcastDay !== undefined) {
    countdownBadge = `<div class="card-countdown"><i class="fa-solid fa-hourglass-half"></i> <span data-card-timer data-day="${anime.broadcastDay}" data-time="${anime.broadcastTime}">--:--</span></div>`;
  } else {
    countdownBadge = `<div class="card-countdown" style="color: var(--text-muted); background: rgba(255,255,255,0.03); border-color: var(--border-glass);"><i class="fa-solid fa-check-double"></i> ${anime.status}</div>`;
  }

  const isLiveApi = anime.id > 1000 ? `<span class="card-badge" style="background: rgba(var(--accent-rgb), 0.15);"><i class="fa-solid fa-cloud"></i> Live</span>` : "";

  return `
    <div class="anime-card" onclick="openAnimeDetailsModal(${anime.id})">
      <div class="card-img-wrap">
        ${isLiveApi}
        <img class="card-img" src="${anime.poster}" alt="${anime.title}" onerror="this.src='https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80';">
        <div class="card-score"><i class="fa-solid fa-star"></i> ${anime.score ? anime.score.toFixed(1) : "N/A"}</div>
        <div class="card-hover-overlay">
          <div class="hover-genres">${genreTags}</div>
          <p class="hover-synopsis">${anime.synopsis}</p>
        </div>
      </div>
      <div class="card-info">
        <h3 class="card-title">${anime.title}</h3>
        <div class="card-footer">
          <span class="card-episode"><i class="fa-solid fa-tv"></i> ${anime.episodes ? anime.episodes + ' eps' : 'Ongoing'}</span>
          ${countdownBadge}
        </div>
      </div>
    </div>
  `;
}

function renderTrendingAndTopRated() {
  const trendingTrack = document.getElementById("trending-carousel-track");
  const topRatedTrack = document.getElementById("top-rated-carousel-track");
  
  // Seeding sorted items
  const trending = [...LOCAL_ANIME_DB].filter(a => a.status === "airing");
  const topRated = [...LOCAL_ANIME_DB].sort((a,b) => b.score - a.score);

  trendingTrack.innerHTML = trending.map(anime => buildAnimeCardHtml(anime)).join("");
  topRatedTrack.innerHTML = topRated.map(anime => buildAnimeCardHtml(anime)).join("");
}

function renderTodayReleases() {
  const todayGrid = document.getElementById("today-releases-grid");
  const now = new Date();
  // Adjust to JST representation
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const jst = new Date(utc + (9 * 3600000));
  const currentJstDay = jst.getDay(); // 0 = Sunday, 1 = Monday ...

  const todayAnimes = LOCAL_ANIME_DB.filter(a => a.status === "airing" && a.broadcastDay === currentJstDay);

  if (todayAnimes.length === 0) {
    todayGrid.innerHTML = `
      <div class="no-releases">
        <i class="fa-solid fa-mug-hot"></i>
        <p>No episodes scheduled to air in Japan today.</p>
      </div>
    `;
  } else {
    todayGrid.innerHTML = todayAnimes.map(anime => buildAnimeCardHtml(anime)).join("");
  }
}

// ==========================================================================
// 6. Interactive Spotlight Hero Slider
// ==========================================================================
function renderHeroSpotlight() {
  const sliderTrack = document.getElementById("hero-slider-track");
  const dotsContainer = document.getElementById("hero-dots");
  
  let slideHtml = "";
  let dotsHtml = "";

  spotlightAnimeList.forEach((anime, idx) => {
    const isActive = idx === 0 ? "active" : "";
    const inWatchlist = isAnimeInWatchlist(anime.id);
    const watchlistBtnText = inWatchlist ? `<i class="fa-solid fa-check"></i> In Watchlist` : `<i class="fa-solid fa-plus"></i> Add Watchlist`;

    slideHtml += `
      <div class="hero-slide ${isActive}" style="background-image: url('${anime.banner}');" data-slide-index="${idx}">
        <div class="hero-overlay">
          <div class="hero-meta">
            <span class="hero-tag">${anime.format}</span>
            <span class="hero-rating"><i class="fa-solid fa-star"></i> ${anime.score.toFixed(2)}</span>
          </div>
          <h1 class="hero-title">${anime.title}</h1>
          <p class="hero-synopsis">${anime.synopsis}</p>
          
          <div style="margin-bottom: 2rem; display: flex; gap: 2rem; flex-wrap: wrap;">
            <!-- Realtime Clock Widget -->
            <div class="hero-countdown-box">
              <span class="countdown-label"><i class="fa-solid fa-clock"></i> Next Episode In</span>
              <div class="countdown-timer" data-countdown-target data-day="${anime.broadcastDay}" data-time="${anime.broadcastTime}">
                <div class="timer-segment">
                  <span class="timer-value" data-val="days">00</span>
                  <span class="timer-label">Days</span>
                </div>
                <div class="timer-divider">:</div>
                <div class="timer-segment">
                  <span class="timer-value" data-val="hours">00</span>
                  <span class="timer-label">Hours</span>
                </div>
                <div class="timer-divider">:</div>
                <div class="timer-segment">
                  <span class="timer-value" data-val="minutes">00</span>
                  <span class="timer-label">Mins</span>
                </div>
                <div class="timer-divider">:</div>
                <div class="timer-segment">
                  <span class="timer-value" data-val="seconds">00</span>
                  <span class="timer-label">Secs</span>
                </div>
              </div>
            </div>

            <div class="hero-actions" style="align-self: center;">
              <button class="btn-primary" onclick="openAnimeDetailsModal(${anime.id})">
                <i class="fa-solid fa-circle-info"></i> View Details
              </button>
              <button class="btn-secondary" onclick="event.stopPropagation(); toggleWatchlistFromHero(${anime.id}, this)">
                ${watchlistBtnText}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    dotsHtml += `<div class="slider-dot ${isActive}" onclick="goToHeroSlide(${idx})"></div>`;
  });

  sliderTrack.innerHTML = slideHtml;
  dotsContainer.innerHTML = dotsHtml;
}

function goToHeroSlide(index) {
  currentHeroIndex = index;
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  
  slides.forEach((slide, idx) => {
    if (idx === index) {
      slide.classList.add("active");
      dots[idx].classList.add("active");
    } else {
      slide.classList.remove("active");
      dots[idx].classList.remove("active");
    }
  });
}

function startSpotlightAutoplay() {
  setInterval(() => {
    currentHeroIndex = (currentHeroIndex + 1) % spotlightAnimeList.length;
    goToHeroSlide(currentHeroIndex);
  }, 7000); // Shift slider every 7 seconds
}

function toggleWatchlistFromHero(id, buttonEl) {
  const added = toggleWatchlistStatus(id);
  buttonEl.innerHTML = added ? `<i class="fa-solid fa-check"></i> In Watchlist` : `<i class="fa-solid fa-plus"></i> Add Watchlist`;
}

// ==========================================================================
// 7. Full Weekly Schedule Page Builder
// ==========================================================================
function renderSchedulePage(dayNumber) {
  const grid = document.getElementById("full-schedule-grid");
  const isAllAiring = LOCAL_ANIME_DB.filter(a => a.status === "airing" || a.status === "upcoming");
  
  let dayFiltered = [];
  if (dayNumber !== undefined) {
    dayFiltered = isAllAiring.filter(a => a.broadcastDay === dayNumber);
  } else {
    const todayJst = new Date(new Date().getTime() + (new Date().getTimezoneOffset() * 60000) + (9 * 3600000));
    dayFiltered = isAllAiring.filter(a => a.broadcastDay === todayJst.getDay());
  }

  if (dayFiltered.length === 0) {
    grid.innerHTML = `
      <div class="no-releases">
        <i class="fa-solid fa-circle-xmark" style="font-size: 2.5rem;"></i>
        <p>No scheduled release details recorded for this weekday.</p>
      </div>
    `;
  } else {
    grid.innerHTML = dayFiltered.map(anime => buildAnimeCardHtml(anime)).join("");
  }
  
  // Calculate badge numbers dynamically for each weekday button tab
  const weekdays = [0, 1, 2, 3, 4, 5, 6];
  weekdays.forEach(day => {
    const count = isAllAiring.filter(a => a.broadcastDay === day).length;
    const badgeMap = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    document.getElementById(`badge-${badgeMap[day]}`).innerText = count;
  });
}

// ==========================================================================
// 8. Watchlist Page Builder
// ==========================================================================
function renderWatchlistPage() {
  const grid = document.getElementById("watchlist-cards-grid");
  
  if (watchlist.length === 0) {
    grid.innerHTML = `
      <div class="no-releases" style="grid-column: 1 / -1; min-height: 300px;">
        <i class="fa-solid fa-heart-broken" style="font-size: 3rem; color: var(--accent); filter: drop-shadow(0 0 10px rgba(var(--accent-rgb), 0.2));"></i>
        <p>Your watchlist is currently empty.</p>
        <button class="btn-primary" onclick="switchTab('search')" style="margin-top: 1rem;">
          <i class="fa-solid fa-magnifying-glass"></i> Browse Anime Catalog
        </button>
      </div>
    `;
    return;
  }

  let cardsHtml = "";
  
  watchlist.forEach(watchItem => {
    const anime = findAnimeById(watchItem.id);
    if (!anime) return;

    const progressPercent = Math.round((watchItem.watchedEpisodes.length / anime.episodes) * 100);
    const remainingCount = anime.episodes - watchItem.watchedEpisodes.length;

    cardsHtml += `
      <div class="anime-card" onclick="openAnimeDetailsModal(${anime.id})">
        <div class="card-img-wrap">
          <img class="card-img" src="${anime.poster}" alt="${anime.title}">
          <div class="card-score"><i class="fa-solid fa-heart"></i> Progress</div>
        </div>
        <div class="card-info">
          <h3 class="card-title">${anime.title}</h3>
          
          <div style="font-size: 0.8rem; color: var(--text-secondary); display:flex; justify-content:space-between; margin-top: 0.2rem;">
            <span>${watchItem.watchedEpisodes.length} / ${anime.episodes} Watched</span>
            <span style="font-weight:700; color: var(--accent);">${progressPercent}%</span>
          </div>

          <div class="watchlist-progress-bar">
            <div class="watchlist-progress-fill" style="width: ${progressPercent}%;"></div>
          </div>
          
          <div class="card-footer" style="margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid var(--border-glass);">
            <span>${remainingCount > 0 ? remainingCount + ' left' : 'Completed!'}</span>
            <button class="btn-secondary" style="font-size: 0.7rem; padding: 0.25rem 0.5rem; border-radius: 6px;" onclick="event.stopPropagation(); toggleWatchlistStatus(${anime.id});">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = cardsHtml;
}

// ==========================================================================
// 9. Jikan API Integration & Search System
// ==========================================================================

const POPULAR_GENRES = ["Action", "Adventure", "Fantasy", "Drama", "Sci-Fi", "Comedy", "Romance", "Suspense", "Award Winning"];

function initGenreFilterRow() {
  const row = document.getElementById("search-genre-row");
  let html = `<button class="genre-bubble active" id="genre-bubble-all" onclick="selectGenreFilter('')">All Genres</button>`;
  
  POPULAR_GENRES.forEach(genre => {
    html += `<button class="genre-bubble" data-genre="${genre}" onclick="selectGenreFilter('${genre}')">${genre}</button>`;
  });
  
  row.innerHTML = html;
}

function selectGenreFilter(genre) {
  selectedGenre = genre;
  document.querySelectorAll(".genre-bubble").forEach(btn => {
    if (btn.getAttribute("data-genre") === genre || (genre === "" && btn.id === "genre-bubble-all")) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  runGlobalLibraryFilters();
}

/**
 * Filter dispatcher combining search inputs, formatting, status tags, and genres.
 */
function runGlobalLibraryFilters() {
  const query = document.getElementById("search-bar-input").value.trim().toLowerCase();
  const format = document.getElementById("filter-format").value;
  const status = document.getElementById("filter-status").value;
  const sort = document.getElementById("filter-sort").value;
  
  const resultsGrid = document.getElementById("search-results-grid");
  
  // 1. Initial filter over seeded local database
  let matches = LOCAL_ANIME_DB.filter(anime => {
    const matchQuery = anime.title.toLowerCase().includes(query) || anime.synopsis.toLowerCase().includes(query);
    const matchFormat = format === "all" || anime.format.toLowerCase() === format;
    const matchStatus = status === "all" || anime.status === status;
    const matchGenre = selectedGenre === "" || anime.genres.includes(selectedGenre);
    
    return matchQuery && matchFormat && matchStatus && matchGenre;
  });

  // 2. Perform sorting
  if (sort === "score") {
    matches.sort((a,b) => b.score - a.score);
  } else if (sort === "popularity") {
    // Standard mock index
    matches.sort((a,b) => a.id - b.id);
  }

  // 3. Render matches
  if (matches.length > 0) {
    resultsGrid.innerHTML = matches.map(anime => buildAnimeCardHtml(anime)).join("");
  } else {
    // No local results found. Offer Live fetch or show placeholder
    if (query.length >= 3) {
      triggerJikanLiveQuery(query);
    } else {
      resultsGrid.innerHTML = `
        <div class="no-releases" style="grid-column: 1 / -1;">
          <i class="fa-solid fa-eye-slash" style="font-size: 2.5rem;"></i>
          <p>No results found locally. Type 3 or more characters to trigger live network query!</p>
        </div>
      `;
    }
  }
}

/**
 * Connects directly to the live Jikan API v4 (MyAnimeList mirror).
 */
function triggerJikanLiveQuery(query) {
  const resultsGrid = document.getElementById("search-results-grid");
  
  // Render loading state inside results grid
  resultsGrid.innerHTML = `
    <div class="spinner-container" style="grid-column: 1 / -1;">
      <div class="loading-spinner"></div>
      <p style="color: var(--text-secondary); font-size: 0.9rem;">Fetching live data from Jikan API...</p>
    </div>
  `;

  // Rate limit / check cache first
  if (apiSearchCache[query]) {
    renderJikanApiResults(apiSearchCache[query]);
    return;
  }

  // Debounced API Execution
  clearTimeout(searchDebounceTimeout);
  searchDebounceTimeout = setTimeout(() => {
    fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=12`)
      .then(res => {
        if (!res.ok) throw new Error("API Limit Reached");
        return res.json();
      })
      .then(json => {
        if (!json.data || json.data.length === 0) {
          resultsGrid.innerHTML = `
            <div class="no-releases" style="grid-column: 1 / -1;">
              <i class="fa-solid fa-ghost" style="font-size: 2.5rem;"></i>
              <p>No anime matching "${query}" found on MyAnimeList network.</p>
            </div>
          `;
          return;
        }

        // Map live API objects to match AniPulse structure
        const mappedResults = json.data.map(liveItem => {
          // Find standard broadcast specifications
          const jstDay = liveItem.broadcast && liveItem.broadcast.day ? mapJstDayStringToNumber(liveItem.broadcast.day) : undefined;
          const jstTime = liveItem.broadcast && liveItem.broadcast.time ? liveItem.broadcast.time : undefined;

          return {
            id: liveItem.mal_id + 10000, // Offset offset index key to prevent overlaps
            title: liveItem.title_english || liveItem.title,
            synopsis: liveItem.synopsis || "No description supplied.",
            format: liveItem.type || "TV Series",
            status: liveItem.airing ? "airing" : (liveItem.status === "Not yet aired" ? "upcoming" : "completed"),
            episodes: liveItem.episodes || 12,
            score: liveItem.score || 7.0,
            studio: liveItem.studios && liveItem.studios[0] ? liveItem.studios[0].name : "Unknown",
            source: liveItem.source || "Manga",
            genres: liveItem.genres ? liveItem.genres.map(g => g.name) : ["Fantasy"],
            broadcast: liveItem.broadcast && liveItem.broadcast.string ? liveItem.broadcast.string : "N/A",
            broadcastDay: jstDay,
            broadcastTime: jstTime,
            poster: liveItem.images.jpg.large_image_url || liveItem.images.jpg.image_url,
            banner: liveItem.images.jpg.large_image_url, // Fallback banner
            tagline: "Trending Live Selection"
          };
        });

        // Cache results
        apiSearchCache[query] = mappedResults;
        renderJikanApiResults(mappedResults);
      })
      .catch(err => {
        console.error("Jikan Live API Connection Error: ", err);
        resultsGrid.innerHTML = `
          <div class="no-releases" style="grid-column: 1 / -1;">
            <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; color: var(--accent-gold);"></i>
            <p>Jikan API rate limits met. Displaying cached matching seeds.</p>
            <button class="btn-primary" onclick="runGlobalLibraryFilters()" style="margin-top: 1rem;">Retry</button>
          </div>
        `;
      });
  }, 500);
}

function renderJikanApiResults(resultsList) {
  const resultsGrid = document.getElementById("search-results-grid");
  const format = document.getElementById("filter-format").value;
  const status = document.getElementById("filter-status").value;

  const filtered = resultsList.filter(anime => {
    const matchFormat = format === "all" || anime.format.toLowerCase() === format;
    const matchStatus = status === "all" || anime.status === status;
    const matchGenre = selectedGenre === "" || anime.genres.includes(selectedGenre);
    return matchFormat && matchStatus && matchGenre;
  });

  if (filtered.length === 0) {
    resultsGrid.innerHTML = `
      <div class="no-releases" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-filter-circle-xmark" style="font-size: 2.5rem;"></i>
        <p>No live matches fit your current drop-down filters.</p>
      </div>
    `;
  } else {
    resultsGrid.innerHTML = filtered.map(anime => buildAnimeCardHtml(anime)).join("");
  }
}

function mapJstDayStringToNumber(dayStr) {
  const cleaned = dayStr.trim().toLowerCase();
  if (cleaned.startsWith("mon")) return 1;
  if (cleaned.startsWith("tue")) return 2;
  if (cleaned.startsWith("wed")) return 3;
  if (cleaned.startsWith("thu")) return 4;
  if (cleaned.startsWith("fri")) return 5;
  if (cleaned.startsWith("sat")) return 6;
  if (cleaned.startsWith("sun")) return 0;
  return undefined;
}

// ==========================================================================
// 10. Immersive Details Backdrop Modal & Tracker Handler
// ==========================================================================

function openAnimeDetailsModal(id) {
  const anime = findAnimeById(id);
  if (!anime) return;

  const modal = document.getElementById("details-modal");
  
  // Set graphics
  document.getElementById("modal-banner-bg").style.backgroundImage = `url('${anime.banner || anime.poster}')`;
  document.getElementById("modal-poster-img").src = anime.poster;
  document.getElementById("modal-poster-img").alt = anime.title;
  
  // Set metadata texts
  document.getElementById("modal-title-text").innerText = anime.title;
  document.getElementById("modal-synopsis-text").innerText = anime.synopsis;
  document.getElementById("modal-studio-text").innerHTML = `Studio: <span>${anime.studio}</span>`;
  
  document.getElementById("modal-spec-status").innerText = anime.status.toUpperCase();
  document.getElementById("modal-spec-score").innerHTML = `<i class="fa-solid fa-star"></i> ${anime.score ? anime.score.toFixed(2) : "N/A"}`;
  document.getElementById("modal-spec-broadcast").innerText = anime.broadcast;
  document.getElementById("modal-spec-format").innerText = anime.format;
  document.getElementById("modal-spec-episodes").innerText = anime.episodes || "Ongoing";
  document.getElementById("modal-spec-source").innerText = anime.source;

  // Render Genre bubbles inside details
  const genresBox = document.getElementById("modal-genres-container");
  genresBox.innerHTML = anime.genres.map(g => `<span class="modal-genre-tag">${g}</span>`).join("");

  // Countdown element
  const countdownBox = document.getElementById("modal-countdown-container");
  const countdownTimer = document.getElementById("modal-countdown-timer");

  if (anime.status === "airing" && anime.broadcastDay !== undefined) {
    countdownBox.style.display = "block";
    countdownTimer.setAttribute("data-day", anime.broadcastDay);
    countdownTimer.setAttribute("data-time", anime.broadcastTime);
  } else {
    countdownBox.style.display = "none";
  }

  // Episode Checkbox Grid builder
  renderModalEpisodeGrid(anime);

  // Dynamic Watchlist Quick button toggle
  updateModalWatchlistButtonState(id);

  // Recommendations builder
  renderModalRecommendations(anime);

  // Show
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background body scroll
  
  // Active ticking updates immediately
  runTimerUpdateTickers();
}

function closeAnimeDetailsModal() {
  const modal = document.getElementById("details-modal");
  modal.classList.remove("active");
  document.body.style.overflow = ""; // Re-enable window scroll
}

function updateModalWatchlistButtonState(id) {
  const btn = document.getElementById("modal-watchlist-toggle-btn");
  const inList = isAnimeInWatchlist(id);
  
  if (inList) {
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Remove from Watchlist`;
    btn.style.background = "rgba(255, 255, 255, 0.05)";
    btn.style.border = "1px solid var(--border-glass-active)";
    btn.style.color = "var(--text-primary)";
    btn.style.boxShadow = "none";
  } else {
    btn.innerHTML = `<i class="fa-solid fa-heart"></i> Add to Watchlist`;
    btn.style.background = "var(--accent)";
    btn.style.border = "none";
    btn.style.color = "var(--bg-deep)";
    btn.style.boxShadow = "var(--neon-shadow)";
  }

  // Re-bind actions
  btn.onclick = () => {
    toggleWatchlistStatus(id);
    renderWatchlistPage();
  };
}

function renderModalEpisodeGrid(anime) {
  const grid = document.getElementById("modal-episode-grid");
  const ratioLabel = document.getElementById("modal-tracker-ratio");
  
  const watchlistObj = watchlist.find(w => w.id === anime.id);
  
  if (!watchlistObj) {
    // If not in watchlist, show tracker blocked / prompt user to add to watchlist to track progress
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); font-size: 0.8rem; padding: 1rem 0;">
        <i class="fa-solid fa-lock" style="margin-bottom: 0.4rem;"></i>
        <p>Add this series to your Watchlist to check off episodes.</p>
      </div>
    `;
    ratioLabel.innerText = "Locked Tracker";
    return;
  }

  const watched = watchlistObj.watchedEpisodes;
  let bubblesHtml = "";

  for (let i = 1; i <= anime.episodes; i++) {
    const isWatched = watched.includes(i) ? "watched" : "";
    bubblesHtml += `
      <button class="episode-bubble ${isWatched}" onclick="toggleEpisodeWatchState(${anime.id}, ${i}, this)">
        Ep ${i}
      </button>
    `;
  }

  grid.innerHTML = bubblesHtml;
  ratioLabel.innerText = `${watched.length} / ${anime.episodes} Watched`;
}

function toggleEpisodeWatchState(animeId, episodeNum, buttonEl) {
  const watchlistObj = watchlist.find(w => w.id === animeId);
  if (!watchlistObj) return;

  const idx = watchlistObj.watchedEpisodes.indexOf(episodeNum);
  if (idx > -1) {
    // Unwatch
    watchlistObj.watchedEpisodes.splice(idx, 1);
    buttonEl.classList.remove("watched");
  } else {
    // Watch
    watchlistObj.watchedEpisodes.push(episodeNum);
    buttonEl.classList.add("watched");
  }

  // Resort arrays to keep clean chronological indexes
  watchlistObj.watchedEpisodes.sort((a,b) => a - b);
  
  // Sync
  syncWatchlistToStorage();
  renderWatchlistPage();
  
  // Update ratio
  const anime = findAnimeById(animeId);
  if (anime) {
    document.getElementById("modal-tracker-ratio").innerText = `${watchlistObj.watchedEpisodes.length} / ${anime.episodes} Watched`;
  }
}

function renderModalRecommendations(anime) {
  const recGrid = document.getElementById("modal-rec-grid");
  
  // Extract similar seeds based on matching first genre tag, omitting itself
  const matches = LOCAL_ANIME_DB.filter(a => a.id !== anime.id && a.genres.includes(anime.genres[0])).slice(0, 3);
  
  if (matches.length === 0) {
    // Fallback recommendation selection
    const fallbacks = LOCAL_ANIME_DB.filter(a => a.id !== anime.id).slice(0, 3);
    recGrid.innerHTML = fallbacks.map(a => `
      <div class="rec-card" onclick="openAnimeDetailsModal(${a.id})">
        <img src="${a.poster}" alt="${a.title}">
        <div class="rec-title-overlay">${a.title}</div>
      </div>
    `).join("");
  } else {
    recGrid.innerHTML = matches.map(a => `
      <div class="rec-card" onclick="openAnimeDetailsModal(${a.id})">
        <img src="${a.poster}" alt="${a.title}">
        <div class="rec-title-overlay">${a.title}</div>
      </div>
    `).join("");
  }
}

// ==========================================================================
// 11. Custom Tab Routing System (SPA Manager)
// ==========================================================================
function switchTab(targetTabId) {
  activeTab = targetTabId;

  // Toggle active list highlights inside navbar
  document.querySelectorAll(".nav-item").forEach(item => {
    if (item.getAttribute("data-tab") === targetTabId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Toggle visible sections
  document.querySelectorAll(".page-section").forEach(sec => {
    if (sec.id === `page-${targetTabId}`) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });

  // Scroll to header top
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Custom renders for specific pages
  if (targetTabId === "calendar") {
    const todayJst = new Date(new Date().getTime() + (new Date().getTimezoneOffset() * 60000) + (9 * 3600000));
    const activeTabButton = document.querySelector(`.day-tab[data-day="${todayJst.getDay()}"]`);
    if (activeTabButton) {
      document.querySelectorAll(".day-tab").forEach(tab => tab.classList.remove("active"));
      activeTabButton.classList.add("active");
    }
    renderSchedulePage(todayJst.getDay());
  } else if (targetTabId === "watchlist") {
    renderWatchlistPage();
  } else if (targetTabId === "search") {
    runGlobalLibraryFilters();
  }
}

// ==========================================================================
// 12. Theme Engine Configurator
// ==========================================================================
function initThemeSelector() {
  const selectedTheme = localStorage.getItem("anipulse_theme") || "cyan";
  document.documentElement.setAttribute("data-theme", selectedTheme);
  
  // Highlight active dot
  document.querySelectorAll(".accent-dot").forEach(dot => {
    if (dot.getAttribute("data-accent") === selectedTheme) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });

  // Bind dots
  document.querySelectorAll(".accent-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      const accent = dot.getAttribute("data-accent");
      
      document.querySelectorAll(".accent-dot").forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      
      document.documentElement.setAttribute("data-theme", accent);
      localStorage.setItem("anipulse_theme", accent);
      
      // Dynamic visual refresh for ticking spotlight accents
      renderHeroSpotlight();
      runTimerUpdateTickers();
    });
  });
}

// ==========================================================================
// 13. DOM Bindings & App Initialization
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Theme selection configuration
  initThemeSelector();
  
  // Storage bootstrapper
  initWatchlistFromStorage();
  
  // Layout rendering
  renderTrendingAndTopRated();
  renderTodayReleases();
  renderHeroSpotlight();
  startSpotlightAutoplay();
  
  // Compact Calendar schedule counts
  renderSchedulePage();

  // Genres bubble rows search setup
  initGenreFilterRow();

  // Set real-time scheduler countdown update interval (ticking every 1000ms)
  countdownInterval = setInterval(runTimerUpdateTickers, 1000);
  runTimerUpdateTickers(); // Kickstart instantly

  // Event Listeners: Navbar Menu Tabs routing
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      const tab = item.getAttribute("data-tab");
      switchTab(tab);
    });
  });

  // Action Button redirections
  document.getElementById("go-to-calendar").addEventListener("click", () => {
    switchTab("calendar");
  });

  // Calendar Day Tabs filter events
  document.querySelectorAll(".day-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".day-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const day = parseInt(tab.getAttribute("data-day"));
      renderSchedulePage(day);
    });
  });

  // Close details modal events
  document.getElementById("modal-close-btn").addEventListener("click", closeAnimeDetailsModal);
  
  // Closing modal on clicking backdrop
  document.getElementById("details-modal").addEventListener("click", (e) => {
    if (e.target.id === "details-modal") {
      closeAnimeDetailsModal();
    }
  });

  // Library Dynamic Search filters
  document.getElementById("search-bar-input").addEventListener("input", runGlobalLibraryFilters);
  document.getElementById("filter-format").addEventListener("change", runGlobalLibraryFilters);
  document.getElementById("filter-status").addEventListener("change", runGlobalLibraryFilters);
  document.getElementById("filter-sort").addEventListener("change", runGlobalLibraryFilters);

  // Set highlighting border focus on active today weekday tab
  const todayJst = new Date(new Date().getTime() + (new Date().getTimezoneOffset() * 60000) + (9 * 3600000));
  const todayWeekIndex = todayJst.getDay();
  const dayTabMap = ["tab-sun", "tab-mon", "tab-tue", "tab-wed", "tab-thu", "tab-fri", "tab-sat"];
  const currentDayTab = document.getElementById(dayTabMap[todayWeekIndex]);
  if (currentDayTab) {
    currentDayTab.classList.add("is-today");
  }
});
