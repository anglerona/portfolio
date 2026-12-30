const SONGS = ["song1.mp3", "song2.mp3", "song3.mp3", "song4.mp3"];

export const TRACKS = SONGS.map((file) => `/music/${encodeURIComponent(file)}`);
