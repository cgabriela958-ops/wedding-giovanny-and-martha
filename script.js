const envelopeWrap = document.getElementById("envelopeWrap");
const envelope = document.getElementById("envelope");
const content = document.getElementById("invitationContent");

function openInvitation() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  envelopeWrap.classList.add("opened");
  envelopeWrap.removeAttribute("role");
  envelopeWrap.removeAttribute("tabindex");
  content.classList.add("visible");
  startMusic();
  setTimeout(() => content.scrollIntoView({ behavior: "smooth", block: "start" }), 650);
}

envelopeWrap.addEventListener("click", openInvitation);
envelopeWrap.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openInvitation();
  }
});

const weddingDate = new Date("2026-12-26T00:00:00-05:00").getTime();
function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate - now;
  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "00");
    return;
  }
  document.getElementById("days").textContent = Math.floor(distance / 86400000);
  document.getElementById("hours").textContent = Math.floor((distance % 86400000) / 3600000);
  document.getElementById("minutes").textContent = Math.floor((distance % 3600000) / 60000);
  document.getElementById("seconds").textContent = Math.floor((distance % 60000) / 1000);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Música de YouTube (se reproduce desde YouTube, sin descargar el archivo)
const VIDEO_ID = "7HfabBDl_-o";
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
let player = null;
let playerReady = false;
let wantPlay = false;
let isPlaying = false;
let musicFailed = false;

function updateMusicLabel() {
  if (musicFailed) return;
  musicLabel.textContent = isPlaying ? "Pausar música" : "Activar música";
}

function startMusic() {
  if (musicFailed) return;
  wantPlay = true;
  if (playerReady) player.playVideo();
}

function onYouTubeIframeAPIReady() {
  player = new YT.Player("ytPlayer", {
    width: "200",
    height: "200",
    videoId: VIDEO_ID,
    playerVars: { playsinline: 1, controls: 0, rel: 0, loop: 1, playlist: VIDEO_ID },
    events: {
      onReady: () => {
        playerReady = true;
        if (wantPlay) player.playVideo();
      },
      onStateChange: (e) => {
        isPlaying = e.data === YT.PlayerState.PLAYING;
        updateMusicLabel();
      },
      onError: () => {
        musicFailed = true;
        musicLabel.textContent = "Música no disponible";
      }
    }
  });
}

const ytScript = document.createElement("script");
ytScript.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(ytScript);

musicButton.addEventListener("click", () => {
  if (isPlaying) {
    wantPlay = false;
    player.pauseVideo();
  } else {
    startMusic();
  }
});
