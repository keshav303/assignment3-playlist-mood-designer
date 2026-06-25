import React, { useState } from "react";
import "./App.css";

const moods = ["All", "Focus", "Workout", "Travel", "Relax", "Party", "Study"];

const songData = [
  { id: 1, title: "Deep Focus", artist: "Nova Beats", mood: "Focus", duration: 210 },
  { id: 2, title: "Power Run", artist: "Fit Pulse", mood: "Workout", duration: 185 },
  { id: 3, title: "Highway Dreams", artist: "Skyline", mood: "Travel", duration: 240 },
  { id: 4, title: "Ocean Calm", artist: "Blue Aura", mood: "Relax", duration: 260 },
  { id: 5, title: "Night Lights", artist: "DJ Spark", mood: "Party", duration: 200 },
  { id: 6, title: "Study Flow", artist: "Mind Lab", mood: "Study", duration: 230 },
];

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

function App() {
  const [playlists, setPlaylists] = useState([
    {
      id: 1,
      name: "My Focus Mix",
      mood: "Focus",
      songs: [songData[0], songData[5]],
      favorite: false,
    },
  ]);

  const [playlistName, setPlaylistName] = useState("");
  const [selectedMood, setSelectedMood] = useState("Focus");
  const [filterMood, setFilterMood] = useState("All");

  const createPlaylist = () => {
    if (!playlistName.trim()) return;

    const newPlaylist = {
      id: Date.now(),
      name: playlistName,
      mood: selectedMood,
      songs: [],
      favorite: false,
    };

    setPlaylists([...playlists, newPlaylist]);
    setPlaylistName("");
  };

  const addSong = (playlistId, song) => {
    setPlaylists(
      playlists.map((playlist) =>
        playlist.id === playlistId
          ? { ...playlist, songs: [...playlist.songs, song] }
          : playlist
      )
    );
  };

  const removeSong = (playlistId, songIndex) => {
    setPlaylists(
      playlists.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              songs: playlist.songs.filter((_, index) => index !== songIndex),
            }
          : playlist
      )
    );
  };

  const moveSong = (playlistId, index, direction) => {
    setPlaylists(
      playlists.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;

        const newSongs = [...playlist.songs];
        const newIndex = index + direction;

        if (newIndex < 0 || newIndex >= newSongs.length) return playlist;

        [newSongs[index], newSongs[newIndex]] = [
          newSongs[newIndex],
          newSongs[index],
        ];

        return { ...playlist, songs: newSongs };
      })
    );
  };

  const toggleFavorite = (playlistId) => {
    setPlaylists(
      playlists.map((playlist) =>
        playlist.id === playlistId
          ? { ...playlist, favorite: !playlist.favorite }
          : playlist
      )
    );
  };

  const filteredPlaylists =
    filterMood === "All"
      ? playlists
      : playlists.filter((playlist) => playlist.mood === filterMood);

  const totalSongs = playlists.reduce(
    (sum, playlist) => sum + playlist.songs.length,
    0
  );

  const totalFavorites = playlists.filter((playlist) => playlist.favorite).length;

  return (
    <div className="app">
      <header className="hero">
        <h1>Playlist Mood Designer</h1>
        <p>Create mood-based playlists with interactive music cards</p>
      </header>

      <section className="stats">
        <div>
          <h2>{playlists.length}</h2>
          <p>Playlists</p>
        </div>
        <div>
          <h2>{totalSongs}</h2>
          <p>Total Songs</p>
        </div>
        <div>
          <h2>{totalFavorites}</h2>
          <p>Favorites</p>
        </div>
      </section>

      <section className="creator">
        <input
          type="text"
          placeholder="Enter playlist name"
          value={playlistName}
          onChange={(e) => setPlaylistName(e.target.value)}
        />

        <select value={selectedMood} onChange={(e) => setSelectedMood(e.target.value)}>
          {moods.slice(1).map((mood) => (
            <option key={mood}>{mood}</option>
          ))}
        </select>

        <button onClick={createPlaylist}>Create Playlist</button>
      </section>

      <section className="filters">
        {moods.map((mood) => (
          <button
            key={mood}
            className={filterMood === mood ? "active" : ""}
            onClick={() => setFilterMood(mood)}
          >
            {mood}
          </button>
        ))}
      </section>

      <main className="dashboard">
        {filteredPlaylists.map((playlist) => {
          const duration = playlist.songs.reduce(
            (sum, song) => sum + song.duration,
            0
          );

          return (
            <div className={`playlist-card ${playlist.mood.toLowerCase()}`} key={playlist.id}>
              <div className="card-top">
                <div>
                  <h2>{playlist.name}</h2>
                  <span>{playlist.mood}</span>
                </div>
                <button className="fav" onClick={() => toggleFavorite(playlist.id)}>
                  {playlist.favorite ? "❤️" : "🤍"}
                </button>
              </div>

              <p className="duration">
                {playlist.songs.length} songs • {formatTime(duration)}
              </p>

              <div className="song-picker">
                <h3>Add Song</h3>
                {songData
                  .filter((song) => song.mood === playlist.mood)
                  .map((song) => (
                    <button key={song.id} onClick={() => addSong(playlist.id, song)}>
                      + {song.title}
                    </button>
                  ))}
              </div>

              <div className="song-list">
                <h3>Songs</h3>

                {playlist.songs.length === 0 && <p>No songs added yet.</p>}

                {playlist.songs.map((song, index) => (
                  <div className="song" key={`${song.id}-${index}`}>
                    <div>
                      <strong>{song.title}</strong>
                      <p>{song.artist} • {formatTime(song.duration)}</p>
                    </div>

                    <div className="actions">
                      <button onClick={() => moveSong(playlist.id, index, -1)}>↑</button>
                      <button onClick={() => moveSong(playlist.id, index, 1)}>↓</button>
                      <button onClick={() => removeSong(playlist.id, index)}>×</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </main>
      <div className="music-player">
  <div>
    <strong>🎵 Now Playing</strong>
    <p>Deep Focus - Nova Beats</p>
  </div>

  <div className="player-controls">
    <button>⏮</button>
    <button>▶</button>
    <button>⏭</button>
  </div>

  <div className="progress">
    <div className="progress-bar"></div>
  </div>
</div>
    </div>
  );
}

export default App;