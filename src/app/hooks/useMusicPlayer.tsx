import { useContext } from "react";
import { MusicPlayerContext } from "../context/MusicContext";

const useMusicPlayer = () => {
  const ctx = useContext(MusicPlayerContext);

  if (!ctx) {
    throw new Error("useMusicPlayer not match");
  }
  const { state, setState } = ctx;
  // Play a specific track
  function playTrack(index: number): void {
    if (index < 0 || index >= state.tracks.length) return;
    if (index === state.currentTrackIndex) {
      togglePlay();
    } else {
      state.audioPlayer.pause();
      const newAudio = new Audio(state.tracks[index].file);
      void newAudio.play();
      setState((prevState) => ({
        ...prevState,
        audioPlayer: newAudio,
        currentTrackIndex: index,
        isPlaying: true
      }));
    }
  }

  // Toggle play or pause
  function togglePlay(): void {
    if (state.isPlaying) {
      state.audioPlayer.pause();
    } else {
      state.audioPlayer.play();
    }
    setState((prevState) => ({ ...prevState, isPlaying: !prevState.isPlaying }));
  }

  // Play the previous track in the tracks array
  function playPreviousTrack(): void {
    if (state.tracks.length === 0) return;
    const current = state.currentTrackIndex ?? 0;
    const newIndex = (current - 1 + state.tracks.length) % state.tracks.length;
    playTrack(newIndex);
  }

  // Play the next track in the tracks array
  function playNextTrack(): void {
    if (state.tracks.length === 0) return;
    const current = state.currentTrackIndex ?? 0;
    const newIndex = (current + 1) % state.tracks.length;
    playTrack(newIndex);
  }

  return {
    playTrack,
    togglePlay,
    currentTrackName:
      state.currentTrackIndex !== null && state.tracks[state.currentTrackIndex]
        ? state.tracks[state.currentTrackIndex].name
        : null,
    trackList: state.tracks,
    isPlaying: state.isPlaying,
    currentTrackIndex: state.currentTrackIndex,
    playPreviousTrack,
    playNextTrack
  };
};

export default useMusicPlayer;
