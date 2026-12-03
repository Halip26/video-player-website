// daftar video bawaan (campuran youtube dan file mp4 langsung)
// default playlist with multiple free-license sources
const playlistData = [
  {
    title: "Avengers: Doomsday | Final Trailer | In Theaters December 18",
    url: "https://youtu.be/Wb8Tq_HD4E8",
    thumbnail:
      "https://i.ytimg.com/vi/Wb8Tq_HD4E8/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAnHkzDvAj8vwUqja9BWCvXbnEesw",
    desc: "Avengers: Doomsday adalah film pahlawan super terbaru dari Marvel Studios yang dijadwalkan tayang di bioskop Indonesia mulai 16 Desember 2026 (dua hari lebih awal dari jadwal rilis Amerika Serikat pada 18 Desember 2026). Film ini menjadi salah satu rilisan terbesar di Fase Enam Marvel Cinematic Universe (MCU) sekaligus sekuel langsung menuju Avengers: Secret Wars (2027).",
  },
  {
    title: "NOAH - Yang Terdalam (Official Music Video)",
    url: "noah-yang-terdalam.mp4",
    thumbnail: "https://i.ytimg.com/vi/CNbmVEEW-mA/maxresdefault.jpg",
    desc: "NOAH me-remake salah satu video klipnya berjudul “Yang Terdalam”. Video klip ini dirilis oleh Peterpan tahun 2003 silam. Klip ini adalah remake, dibuat ulang di lokasi yang sama (Jakarta) dengan jalan cerita yang sama persis dengan video klip pendahulunya. Diperankan oleh Iqbaal Ramadhan, Difki Khalif dan Rheno Poetiray. Mereka berperan layaknya seperti para personil saat membintangi video klip 'Yang Terdalam' terdahulu.",
  },
  {
    title: "Interstellar - Main Theme (Hans Zimmer)",
    url: "https://www.youtube.com/embed/zSWdZVtXT7E",
    thumbnail: "https://img.youtube.com/vi/UDVtMYqUAyw/mqdefault.jpg",
    desc: "Iconic sci-fi soundtrack composed by Hans Zimmer.",
  },
  {
    title: "Inception - Official Trailer",
    url: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    thumbnail: "https://img.youtube.com/vi/YoHD9XEInc0/mqdefault.jpg",
    desc: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
  },
  {
    title: "Dune: Part Two - Official Trailer",
    url: "https://www.youtube.com/watch?v=Way9Dexny3w",
    thumbnail: "https://img.youtube.com/vi/Way9Dexny3w/mqdefault.jpg",
    desc: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
  },
  {
    title: "Oppenheimer - Official Trailer",
    url: "https://www.youtube.com/watch?v=uYPbbksJxIg",
    thumbnail: "https://img.youtube.com/vi/uYPbbksJxIg/mqdefault.jpg",
    desc: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
  },
  {
    title: "The Batman - Main Trailer",
    url: "https://www.youtube.com/watch?v=mqqft2x_Aa4",
    thumbnail: "https://img.youtube.com/vi/mqqft2x_Aa4/mqdefault.jpg",
    desc: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
  },
  {
    title: "Spider-Man: Across the Spider-Verse - Official Trailer",
    url: "https://www.youtube.com/watch?v=cqGjhVJWtEg",
    thumbnail: "https://img.youtube.com/vi/cqGjhVJWtEg/mqdefault.jpg",
    desc: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
  },
  {
    title: "Good Will Hunting - Official Trailer",
    url: "https://www.youtube.com/watch?v=PaZVjZEFkRs",
    thumbnail: "https://img.youtube.com/vi/PaZVjZEFkRs/mqdefault.jpg",
    desc: "Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help from a psychologist to find direction in his life.",
  },
];
// select dom elements
const videoWrapper = document.getElementById("video-wrapper");
const videoTitle = document.getElementById("video-title");
const videoDesc = document.getElementById("video-desc");
const sourceBadge = document.getElementById("source-badge");
const playlistContainer = document.getElementById("playlist-container");
const urlForm = document.getElementById("url-form");
const urlInput = document.getElementById("video-url-input");
const themeToggleBtn = document.getElementById("theme-toggle");

// theme toggle logic with localstorage persistence
function initTheme() {
  const savedTheme = localStorage.getItem("streamvibe-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggleBtn.textContent = "🌙 Dark";
  }
}

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");

  themeToggleBtn.textContent = isLight ? "🌙 Dark" : "☀️ Light";
  localStorage.setItem("streamvibe-theme", isLight ? "light" : "dark");
});

// detect video platform and extract embed url
function parseVideoSource(url) {
  // youtube
  const ytRegex =
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const ytMatch = url.match(ytRegex);
  if (ytMatch && ytMatch[1]) {
    return {
      type: "YouTube",
      isIframe: true,
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // vimeo
  const vimeoRegex = /vimeo\.com\/(?:video\/)?(\d+)/;
  const vimeoMatch = url.match(vimeoRegex);

  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: "Vimeo",
      isIframe: true,
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // internet archive
  const archiveRegex = /archive\.org\/(?:details|embed)\/([^\/?#&]+)/;
  const archiveMatch = url.match(archiveRegex);
  if (archiveMatch && archiveMatch[1]) {
    return {
      type: "Internet Archive",
      isIframe: true,
      embedUrl: `https://archive.org/embed/${archiveMatch[1]}?autoplay=1`,
    };
  }

  // dailymotion
  const dmRegex =
    /(?:dailymotion\.com\/(?:video|embed\/video)\/|dai\.ly\/)([a-zA-Z0-9]+)/;
  const dmMatch = url.match(dmRegex);
  if (dmMatch && dmMatch[1]) {
    return {
      type: "Dailymotion",
      isIframe: true,
      embedUrl: `https://www.dailymotion.com/embed/video/${dmMatch[1]}?autoplay=1`,
    };
  }

  // fallback to direct video file
  return {
    type: "Direct Video",
    isIframe: false,
    embedUrl: url,
  };
}

// load selected video into the player
function loadVideo(videoObj) {
  const parsed = parseVideoSource(videoObj.url);

  // perbarui teks detail dan badge sumber
  sourceBadge.textContent = parsed.type;
  videoTitle.textContent = videoObj.title;
  videoDesc.textContent = videoObj.desc;

  if (parsed.isIframe) {
    videoWrapper.innerHTML = `
      <iframe 
        src="${parsed.embedUrl}" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
      </iframe>
    `;
  } else {
    videoWrapper.innerHTML = `
      <video controls>
        <source src="${parsed.embedUrl}" type="video/mp4" />
        Your browser does not support the HTML5 video tag.
      </video>
    `;
  }
}

// render playlist cards in sidebar
function renderPlaylist() {
  playlistContainer.innerHTML = "";

  playlistData.forEach((item, index) => {
    const parsed = parseVideoSource(item.url);
    const card = document.createElement("div");
    card.classList.add("playlist-card");
    if (index === 0) card.classList.add("active");

    card.innerHTML = `
      <img src="${item.thumbnail}" alt="${item.title}" />
      <div class="playlist-info">
        <h4>${item.title}</h4>
        <span>${parsed.type}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      // hapus kelas active dari semua kartu lalu tambahkan ke yang diklik
      document
        .querySelectorAll(".playlist-card")
        .forEach((el) => el.classList.remove("active"));
      card.classList.add("active");
      loadVideo(item);
    });

    playlistContainer.appendChild(card);
  });
}

// handle custom url form submission
urlForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const customUrl = urlInput.value.trim();

  if (customUrl) {
    // nonaktifkan highlight playlist saat memutar link eksternal
    document
      .querySelectorAll(".playlist-card")
      .forEach((el) => el.classList.remove("active"));

    loadVideo({
      title: "Custom External Video",
      url: customUrl,
      desc: `Streaming from: ${customUrl}`,
    });

    urlInput.value = "";
  }
});

// set dynamic year for footer
document.getElementById("year").textContent = new Date().getFullYear();

// initialize theme and player on load
initTheme();
renderPlaylist();
loadVideo(playlistData[0]);
