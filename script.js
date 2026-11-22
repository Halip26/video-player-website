// daftar video bawaan (campuran youtube dan file mp4 langsung)
const playlistData = [
  {
    title: "Interstellar - Main Theme (Hans Zimmer)",
    url: "https://www.youtube.com/watch?v=UDVtMYqUAyw",
    thumbnail: "https://img.youtube.com/vi/UDVtMYqUAyw/mqdefault.jpg",
    desc: "Komposisi musik ikonik dari film fiksi ilmiah Interstellar karya Hans Zimmer.",
  },
  {
    title: "Big Buck Bunny (Direct MP4 Source)",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail:
      "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217",
    desc: "Contoh pemutaran video langsung berformat .mp4 menggunakan tag HTML5 <video> bawaan browser.",
  },
  {
    title: "Lo-Fi Hip Hop Radio - Beats to Code",
    url: "https://youtu.be/jfKfPfyJRdk",
    thumbnail: "https://img.youtube.com/vi/jfKfPfyJRdk/mqdefault.jpg",
    desc: "Musik santai untuk menemani sesi ngoding atau belajar.",
  },
  {
    title: "For Bigger Blazes (Direct MP4 Source)",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail:
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=400&q=80",
    desc: "Video sampel resolusi tinggi dari sumber penyimpanan eksternal langsung.",
  },
];

// inisialisasi elemen dom
const videoWrapper = document.getElementById("video-wrapper");
const videoTitle = document.getElementById("video-title");
const videoDesc = document.getElementById("video-desc");
const sourceBadge = document.getElementById("source-badge");
const playlistContainer = document.getElementById("playlist-container");
const urlForm = document.getElementById("url-form");
const urlInput = document.getElementById("video-url-input");

// fungsi mendeteksi jenis sumber video dan mengekstrak id
function parseVideoSource(url) {
  // cek pola url youtube (watch?v=, youtu.be/, embed/, shorts/)
  const ytRegex =
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const ytMatch = url.match(ytRegex);

  if (ytMatch && ytMatch[1]) {
    return {
      type: "YouTube",
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // cek pola url vimeo
  const vimeoRegex = /vimeo\.com\/(?:video\/)?(\d+)/;
  const vimeoMatch = url.match(vimeoRegex);

  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: "Vimeo",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // anggap sebagai direct video file (.mp4, .webm, dll)
  return {
    type: "Direct Video",
    embedUrl: url,
  };
}

// fungsi memuat video ke dalam player
function loadVideo(videoObj) {
  const parsed = parseVideoSource(videoObj.url);

  // perbarui teks detail dan badge sumber
  sourceBadge.textContent = parsed.type;
  videoTitle.textContent = videoObj.title;
  videoDesc.textContent = videoObj.desc;

  // render iframe untuk youtube/vimeo atau tag <video> untuk file langsung
  if (parsed.type === "YouTube" || parsed.type === "Vimeo") {
    videoWrapper.innerHTML = `
      <iframe 
        src="${parsed.embedUrl}" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
      </iframe>
    `;
  } else {
    videoWrapper.innerHTML = `
      <video controls autoplay>
        <source src="${parsed.embedUrl}" type="video/mp4" />
        Browser Anda tidak mendukung pemutar video HTML5.
      </video>
    `;
  }
}

// fungsi merender daftar putar di sidebar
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

// tangani input url kustom dari pengguna
urlForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const customUrl = urlInput.value.trim();

  if (customUrl) {
    // nonaktifkan highlight playlist saat memutar link eksternal
    document
      .querySelectorAll(".playlist-card")
      .forEach((el) => el.classList.remove("active"));

    loadVideo({
      title: "Video Eksternal Kustom",
      url: customUrl,
      desc: `Memutar video dari tautan: ${customUrl}`,
    });

    urlInput.value = "";
  }
});

// atur tahun dinamis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// jalankan saat halaman pertama kali dibuka
renderPlaylist();
loadVideo(playlistData[0]);
