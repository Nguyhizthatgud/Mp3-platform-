import useMusicPlayer from "../../app/hooks/useMusicPlayer";

type Track = {
  name: string | number;
  file: string;
};
const TrackList = () => {
  const { trackList, currentTrackName, playTrack, isPlaying } = useMusicPlayer();

  return (
    <div>
      {trackList.map((track: Track, index: number) => (
        // ( Surprise us with your code here)
        <div
          key={index}
          className={`track-item ${isPlaying && currentTrackName === track.name ? "playing" : ""}`}
          onClick={() => playTrack(index)}
        >
          <div className="song-title">{}</div>
        </div>
      ))}
    </div>
  );
};

export default TrackList;
