import { MusicPlayerProvider } from "./app/context/MusicContext";
import "./App.css";
import MusicPlayer from "./features/components/MusicPlayer.tsx";

const App = () => {
  return (
    <MusicPlayerProvider>
      <MusicPlayer />
    </MusicPlayerProvider>
  );
};

export default App;
