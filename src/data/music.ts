const SONGS: string[] = [];

const PLACEHOLDERS = ["song1.mp3", "song2.mp3", "song3.mp3", "song4.mp3"];

const files = SONGS.length > 0 || process.env.NODE_ENV === "production" ? SONGS : PLACEHOLDERS;

export const TRACKS = files.map((file) => `/music/${encodeURIComponent(file)}`);
