const Name = document.getElementById("song");
const Artist = document.getElementById("artist");
const image = document.getElementById("image");
const like = document.getElementById("like");
const prev = document.getElementById("prev");
const play_pause = document.getElementById("play");
const next = document.getElementById("next");
const repeat = document.getElementById("repeat");
const slider = document.getElementById("slider");
const bar = document.getElementById("nowbar");
const hide = document.getElementById("hide");
const entire = document.getElementById("main");

const current_duration = document.getElementById("current");
const max_duration = document.getElementById("max");

import { songs } from "./song.js";
const pop = songs.filter(song => song.genre == "pop");
const rock = songs.filter(song => song.genre == "rock");
const jazz = songs.filter(song => song.genre == "jazz");
const randb = songs.filter(song => song.genre == "randb");
const indie = songs.filter(song => song.genre == "indie");
const hiphop = songs.filter(song => song.genre == "hiphop");

var play_length;
var currentSongIndex;
var currentPlaylist;


const playlists = {
    songs,
    pop,
    rock,
    jazz,
    randb,
    indie,
    hiphop
};

const audio = document.createElement("audio");

//-----------change song-----------------
function updateSong(playlist, songindex) {
    const song = playlist[songindex];
    image.src = song.image;
    Name.innerText = song.name;
    Artist.innerText = song.artist;
    audio.src = song.audio;
    audio.onloadedmetadata = function() {
        slider.value = 0;
        slider.max = audio.duration;
        timestamp();
    }
    play_length = playlist.length;
    currentSongIndex = songindex;
    currentPlaylist = playlist;


}


//--------------playing a song--------------
window.play = function(songName, playlistName) {
    const playlist = playlists[playlistName];
    const index = playlist.findIndex(song => song.name === songName);
    currentSongIndex = index;
    viewbar();
    updateSong(playlist, currentSongIndex);
    audio.play();
    play_pause.classList.replace("fa-play", "fa-pause");
};



//---------------play/pause button---------------
play_pause.addEventListener("click", () => {
    if (!audio.paused) {
        audio.pause();
        play_pause.classList.replace("fa-pause", "fa-play");

    } else {
        audio.play();
        play_pause.classList.replace("fa-play", "fa-pause");

    }
});


//-------------------like color change-------------
like.addEventListener("click", () => {
    if (like.style.color == "rgb(241, 13, 97)") {
        like.style.color = "";
    } else {
        like.style.color = "rgb(241, 13, 97)";
    }
});


//------------------repeat toggle---------------
repeat.addEventListener("click", () => {
    audio.loop = !audio.loop
    if (audio.loop) {
        repeat.style.color = "#da0dd0"
    } else {
        repeat.style.color = "";
    }
});


//--------previous button----------------
prev.addEventListener("click", () => {
    if (currentSongIndex == 0) {
        currentSongIndex = play_length;
    }
    currentSongIndex--;
    updateSong(currentPlaylist, currentSongIndex);
    audio.play();
    play_pause.classList.replace("fa-play", "fa-pause");
    if (like.style.color == "rgb(241, 13, 97)")
        like.style.color = "rgb(230, 224, 224)";
});


//----------------------Skip button-------------------------------
next.addEventListener("click", () => {
    if (currentSongIndex == (play_length - 1)) {
        currentSongIndex = -1;
    }
    currentSongIndex++;
    updateSong(currentPlaylist, currentSongIndex);
    audio.play();
    play_pause.classList.replace("fa-play", "fa-pause");
    if (like.style.color == "rgb(241, 13, 97)")
        like.style.color = "rgb(230, 224, 224)";

});


//-----------move slider with music------------
function moveSilder() {
    slider.value = audio.currentTime;
};

setInterval(moveSilder, 1000);
setInterval(timestamp, 1000);

//-----------song time----------------
function timestamp() {
    var cmin = parseInt(audio.currentTime / 60)
    var csec = parseInt(audio.currentTime - cmin * 60)
    var mmin = parseInt(audio.duration / 60);
    var msec = parseInt(audio.duration - mmin * 60);
    csec = get_time(csec);
    cmin = get_time(cmin);
    msec = get_time(msec);
    mmin = get_time(mmin);
    current_duration.innerText = cmin + ":" + csec;
    max_duration.innerText = mmin + ":" + msec;
}

//-----------time with format-------------
function get_time(time) {
    if (time < 10) {
        time = "0" + time;
        return time;
    } else {
        return time;
    }
}




//-------------move music with slider------------
slider.addEventListener("change", function() {
    audio.currentTime = slider.value;
    timestamp();
});


//---------automatically play next------------------
audio.addEventListener("ended", () => {
    if (currentSongIndex == play_length - 1) {
        currentSongIndex = -1;
    }
    currentSongIndex++;
    updateSong(currentPlaylist, currentSongIndex);
    play_pause.classList.replace("fa-play", "fa-pause");
    audio.play();
});

//-----------------view nowbar --------------------
function viewbar() {
    bar.style.opacity = "100";
    entire.style.height = "91vh";
}

//-------------------hide nowbar----------------------
hide.addEventListener("click", () => {
    bar.style.opacity = "0";
    entire.style.height = "100vh";
    audio.pause();
});