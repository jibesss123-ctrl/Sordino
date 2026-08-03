import { songs } from "./song.js";

const pop = songs.filter(song => song.genre == "pop");
const rock = songs.filter(song => song.genre == "rock");
const jazz = songs.filter(song => song.genre == "jazz");
const randb = songs.filter(song => song.genre == "randb");
const indie = songs.filter(song => song.genre == "indie");
const hiphop = songs.filter(song => song.genre == "hiphop");

const playlists = {
    songs,
    pop,
    rock,
    jazz,
    randb,
    indie,
    hiphop
};

window.browse = function browse(playlistName, box) {
    // Use querySelector because browse-box is a class, not an ID
    const container = document.querySelector(box);
    if (!container) return;

    const playlist = playlists[playlistName];
    if (!playlist) return;

    for (let i = 0; i < playlist.length; i++) {
        addsong(playlist[i], playlistName, container);
    }
};

function addsong(song, playlistName, container) {
    const box = document.createElement("div");
    box.classList.add("song_box");
    box.onclick = () => play(song.name, playlistName);

    const Cover = document.createElement("img");
    Cover.classList.add("song_box_img");
    Cover.setAttribute("src", song.image);

    const Title = document.createElement("div");
    Title.textContent = song.name;
    Title.classList.add("song_box_title");

    const Artist = document.createElement("div");
    Artist.textContent = song.artist;
    Artist.classList.add("song_box_artist");


    box.append(Cover);
    box.append(Title);
    box.append(Artist)

    container.append(box);
}