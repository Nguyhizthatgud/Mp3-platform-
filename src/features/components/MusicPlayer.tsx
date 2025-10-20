import useMusicPlayer from "../../app/hooks/useMusicPlayer";
import "./MusicPlayer.css";
export default function MusicPlayer() {
  const { playTrack, togglePlay, playNextTrack, playPreviousTrack, trackList, isPlaying, currentTrackIndex } =
    useMusicPlayer();

  const hasTracks = trackList.length > 0;

  const title =
    currentTrackIndex !== null && currentTrackIndex >= 0
      ? trackList[currentTrackIndex]?.name ?? "No track selected"
      : "Select a track to begin";

  return (
    <div className="page min-h-100 flex flex-col bg-from-t-to-b via-blue-400/50 to-purple-600/50 text-gray-900 dark:bg-from-t-to-b-dark dark:via-blue-800/50 dark:to-purple-900/50 dark:text-gray-100">
      <header className="header flex items-center justify-between p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm">
        <div className="brand">🎵 MP3 Platform</div>
        <nav className="nav">
          <a href="#features" className="link">
            Features
          </a>
          <a href="#library" className="link">
            Library
          </a>
          <a href="#about" className="link">
            About
          </a>
        </nav>
      </header>

      <main className="main">
        {/* Hero Section */}
        <section className="hero">
          <h1 className="title">Your Mp3</h1>
          <p className="subtitle">
            Experience high-quality streaming with our lightning-fast, TypeScript-powered music platform.
          </p>

          <div className="controls">
            <button
              type="button"
              onClick={playPreviousTrack}
              disabled={!hasTracks}
              className="button"
              aria-label="Previous track"
            >
              ⏮️
            </button>
            <button
              type="button"
              onClick={togglePlay}
              disabled={!hasTracks}
              className="button playPause"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? "⏸️ Pause" : "▶️ Start Listening"}
            </button>
            <button
              type="button"
              onClick={playNextTrack}
              disabled={!hasTracks}
              className="button"
              aria-label="Next track"
            >
              ⏭️
            </button>
          </div>

          <div className="nowPlaying">
            <span className="nowPlayingLabel">Now Playing:</span>
            <span className="nowPlayingTitle">{title}</span>
          </div>

          {/* Music Library Preview */}
          <section id="library" className="library">
            <h2 className="sectionTitle pt-4">Featured Tracks</h2>
            <p className="librarySubtitle">Discover our curated collection of high-quality audio</p>
            <ul className="list" aria-label="Track list">
              {trackList.map((t: { name: string; file: string }, idx: number) => {
                const active = idx === currentTrackIndex;
                return (
                  <li key={`${t.name}-${idx}`} className={`listItem ${active ? "active" : ""}`}>
                    <button
                      type="button"
                      onClick={() => playTrack(idx)}
                      className="trackButton"
                      aria-current={active ? "true" : undefined}
                    >
                      <span className="trackInfo">
                        <span className="trackName">{t.name}</span>
                        <span className="trackArtist">Featured Artist</span>
                      </span>
                      {active && <span className="badge">{isPlaying ? "🔊 Playing" : "⏸️ Paused"}</span>}
                    </button>
                  </li>
                );
              })}
              {!hasTracks && <li className="empty">No tracks available. Check back soon!</li>}
            </ul>
          </section>
        </section>
      </main>

      <footer className="footer">
        <div className="footerContent">
          <div className="footerBrand">🎵 MP3 Platform</div>
          <div className="footerLinks">
            <a href="#privacy" className="footerLink">
              Privacy
            </a>
            <a href="#terms" className="footerLink">
              Terms
            </a>
            <a href="#contact" className="footerLink">
              Contact
            </a>
          </div>
        </div>
        <small className="copyright">© {new Date().getFullYear()} MP3 Platform. All rights reserved.</small>
      </footer>
    </div>
  );
}
