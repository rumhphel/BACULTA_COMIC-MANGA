function showSection(sectionId) {
  document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  if (sectionId === 'library') loadManga();
}

function login(event) {
  event.preventDefault();
  alert('Logged in successfully!');
  showSection('library');
}

function register(event) {
  event.preventDefault();
  alert('Account created successfully!');
  showSection('login');
}

// ---- MANGA DATA ---- //
const mangaList = [
  { title: "Naruto", image: "https://cdn.myanimelist.net/images/manga/3/117681.jpg", desc: "A young ninja strives to become the Hokage of his village." },
  { title: "One Piece", image: "https://cdn.myanimelist.net/images/manga/2/253146.jpg", desc: "Luffy sets sail to find the legendary treasure known as the One Piece." },
  { title: "Attack on Titan", image: "https://cdn.myanimelist.net/images/manga/2/37846.jpg", desc: "Humanity fights for survival against giant humanoid Titans." },
  { title: "My Hero Academia", image: "https://cdn.myanimelist.net/images/manga/3/188950.jpg", desc: "In a world of heroes, a powerless boy dreams of becoming one." },
  { title: "Demon Slayer", image: "https://cdn.myanimelist.net/images/manga/3/179053.jpg", desc: "A young boy hunts demons after his family’s tragic loss." },
  { title: "Bleach", image: "https://cdn.myanimelist.net/images/manga/3/54525.jpg", desc: "Ichigo Kurosaki gains the powers of a Soul Reaper." },
  { title: "Jujutsu Kaisen", image: "https://cdn.myanimelist.net/images/manga/3/213932.jpg", desc: "Yuji Itadori battles curses and discovers a dark world of sorcery." },
  { title: "Death Note", image: "https://cdn.myanimelist.net/images/manga/2/54453.jpg", desc: "A notebook that kills anyone whose name is written inside." },
  { title: "Tokyo Ghoul", image: "https://cdn.myanimelist.net/images/manga/3/111005.jpg", desc: "A college student becomes half-ghoul after a deadly encounter." },
  { title: "Chainsaw Man", image: "https://cdn.myanimelist.net/images/manga/3/212226.jpg", desc: "A young man merges with his pet devil to hunt monsters." },
  { title: "Hunter x Hunter", image: "https://cdn.myanimelist.net/images/manga/2/253092.jpg", desc: "Gon sets out on a journey to find his missing father, a Hunter." },
  { title: "Fullmetal Alchemist", image: "https://cdn.myanimelist.net/images/manga/3/243675.jpg", desc: "Two brothers use alchemy to restore what they’ve lost." },
  { title: "Dragon Ball", image: "https://cdn.myanimelist.net/images/manga/2/260943.jpg", desc: "Goku embarks on adventures to gather the seven Dragon Balls." },
  { title: "Black Clover", image: "https://cdn.myanimelist.net/images/manga/3/260531.jpg", desc: "Asta dreams to become the Wizard King despite having no magic." },
  { title: "One Punch Man", image: "https://cdn.myanimelist.net/images/manga/3/80661.jpg", desc: "A hero who defeats enemies with a single punch seeks excitement." },
  { title: "Fairy Tail", image: "https://cdn.myanimelist.net/images/manga/1/260554.jpg", desc: "Join the magical adventures of Natsu and his guild." },
  { title: "Boruto", image: "https://cdn.myanimelist.net/images/manga/3/188449.jpg", desc: "The son of Naruto seeks his own ninja path." },
  { title: "Spy x Family", image: "https://cdn.myanimelist.net/images/manga/2/264012.jpg", desc: "A spy, an assassin, and a telepath form an unusual family." },
  { title: "Blue Lock", image: "https://cdn.myanimelist.net/images/manga/3/244182.jpg", desc: "A competition to create the best soccer striker in Japan." },
  { title: "Haikyuu!!", image: "https://cdn.myanimelist.net/images/manga/3/266434.jpg", desc: "A determined volleyball player with big dreams." },
  { title: "Solo Leveling", image: "https://cdn.myanimelist.net/images/manga/3/245483.jpg", desc: "An E-rank hunter rises to become the world’s strongest." },
  { title: "Vinland Saga", image: "https://cdn.myanimelist.net/images/manga/3/174445.jpg", desc: "A young Viking seeks revenge in a war-torn land." },
  { title: "Berserk", image: "https://cdn.myanimelist.net/images/manga/3/245955.jpg", desc: "A lone mercenary fights against fate and monsters." },
  { title: "Tokyo Revengers", image: "https://cdn.myanimelist.net/images/manga/3/258224.jpg", desc: "A delinquent travels back in time to save his friends." },
];

function loadManga() {
  const container = document.getElementById("manga-list");
  const backButton = document.getElementById("backButton");
  backButton.classList.add("hidden"); // hide at start
  container.innerHTML = '';
  mangaList.forEach(manga => {
    const card = document.createElement("div");
    card.className = "manga-card";
    card.innerHTML = `
      <img src="${manga.image}" alt="${manga.title}">
      <h3>${manga.title}</h3>
    `;
    card.addEventListener("click", () => openReader(manga));
    container.appendChild(card);
  });
}

function openReader(manga) {
  const container = document.getElementById("manga-list");
  const backButton = document.getElementById("backButton");
  backButton.classList.remove("hidden");
  container.innerHTML = `
    <div class="reader-view">
      <h2>${manga.title}</h2>
      <img src="${manga.image}" alt="${manga.title}">
      <p>${manga.desc}</p>
    </div>
  `;
}

function returnToLibrary() {
  loadManga();
}
