// Sidebar toggle script
const openSidebarBtn = document.getElementById('openSidebar');
const closeSidebarBtn = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
openSidebarBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
});
closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.remove('open');
});
// Optional: Close sidebar when clicking outside
window.addEventListener('click', (e) => {
    if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== openSidebarBtn) {
        sidebar.classList.remove('open');
    }
});


//music player functionality
const progress = document.getElementById('progress-bar');
const song = document.getElementById('song');
const ctrlIcon = document.getElementById('ctrlIcon');
const currTime = document.getElementById('currTime'); 
const duration = document.getElementById('duration');
const volumeBar = document.getElementById('volume-bar');
const songTitle = document.querySelector('.song-title');

song.onloadedmetadata = function() {
    progress.max = song.duration;
    progress.value = song.currentTime;
    duration.textContent = formatTime(song.duration);
    songTitle.textContent = song.src.split('/').pop().replace(/%20/g, ' ').replace('.mp3',''); 

}

function playPause(){
    if(song.paused){
        song.play();
        ctrlIcon.classList.remove('fa-play');
        ctrlIcon.classList.add('fa-pause');
    } else {
        song.pause();
        ctrlIcon.classList.remove('fa-pause');
        ctrlIcon.classList.add('fa-play');
    }
}

song.addEventListener("timeupdate", () => {
    progress.value = song.currentTime;

    // Format into mm:ss
    currTime.textContent = formatTime(song.currentTime);
});

function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

//volume control
volumeBar.addEventListener("input", (e) => {
    const volume = e.target.value;
    song.volume = volume / 100; // Scale 0-100 to 0.0-1.0
});

//seek control progress bar
progress.addEventListener("input", (e) => {
    song.currentTime = e.target.value;
});

//key controls
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault(); // Prevent scrolling
        playPause();
    }}); 

//playlist functionality
// Playlist data
const songs = [
  { title: "Tajdar-e-Haram", file: "music files/Coke Studio Season 8_ Tajdar-e-Haram_ Atif Aslam(MP3_320K).mp3" },
  { title: "Dekhne Waalon Ne", file: "music files/Dekhne Waalon Ne (4K Video) _ Chori Chori Chupke Chupke (2001) _ Salman Khan _ Rani Mukherjee(MP3_320K).mp3" },
  { title: "Janam Janam", file: "music files/Janam Janam Lyrical - Phata Poster Nikhla Hero _ Shahid Kapoor _ Atif Aslam _ Padmini _ Pritam(MP3_320K).mp3" },
  { title: "The Disco Song", file: "music files/The Disco Song  SOTY _ Alia Bhatt _ Sidharth Malhotra _ Varun Dhawan_Disco Deewane_ Vishal _ Shekhar(MP3_320K).mp3" },
  { title: "Malang Sajna", file: "music files/Malang Sajna Lyrics _ Sachet Tandon_ Parampara Tamdon(MP3_320K).mp3" }
];

let currentSong = 0;

// DOM refs
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
// const playBtn = document.getElementById("player-controls"); // your play/pause button

// Load a song
function loadSong(index) {
  if (index < 0 || index >= songs.length) return;
  currentSong = index;
  song.src = songs[currentSong].file;
  songTitle.textContent = songs[currentSong].title;
  song.load();
}

// Next Song
function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
    playPause();
}

// Previous Song
function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  playPause();
}

// Event Listeners
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Auto-next when song ends
song.addEventListener("ended", nextSong);

// Init first song
loadSong(currentSong);

// Populate playlist UI
const songListEl = document.querySelector('.songList');
songs.forEach((s, idx) => {
    const li = document.createElement('li');
    li.classList.add('playlist-item');
    li.textContent = s.title;
    li.style.cursor = 'pointer';
    li.addEventListener('click', () => {
        loadSong(idx);
        playPause();
    });
    songListEl.appendChild(li);
});

// Optional: Highlight current song in playlist
song.addEventListener('play', () => {
    document.querySelectorAll('.playlist-item').forEach((item, idx) => {
        if (idx === currentSong) item.classList.add('active');
        else item.classList.remove('active');
    });
});

//shuffle functionality
const shuffleBtn = document.querySelector('.shuffle-btn');
let isShuffle = false;
shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
    if (isShuffle) {
        // Shuffle songs array
        for (let i = songs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [songs[i], songs[j]] = [songs[j], songs[i]];
        }
        loadSong(0);
        playPause();
    } else {
        // Reload original order
        songs.sort((a, b) => a.title.localeCompare(b.title));
        loadSong(0);
        playPause();
    }
    renderPlaylist();
});

// loop functionality
const loopBtn = document.querySelector('.loop-btn');
let isLoop = false;
loopBtn.addEventListener('click', () => {
    isLoop = !isLoop;
    loopBtn.classList.toggle('active', isLoop);
    song.loop = isLoop;
});