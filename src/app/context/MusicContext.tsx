import React, { useState } from "react";
import Track1 from "../../assets/Travis Scott - FE!N (Lyrics).mp3";
import Track2 from "../../assets/ChoNgayMuaTan(RockVer)clarita.mp3";
import Track3 from "../../assets/CallBack.mp3";
export interface musicPlayerState {
  tracks: {
    name: string;
    file: string;
  }[];
  currentTrackIndex: number | null;
  isPlaying: boolean;
  audioPlayer: HTMLAudioElement;
}

export interface MusicPlayerContextType {
  state: musicPlayerState;
  setState: React.Dispatch<React.SetStateAction<musicPlayerState>>;
}

const MusicPlayerContext = React.createContext<MusicPlayerContextType | undefined>(undefined);

const defaultValues: musicPlayerState = {
  audioPlayer: new Audio(),
  tracks: [
    {
      name: "Travis Scott - FE!N",
      file: Track1
    },
    {
      name: "Chờ Ngày Mưa Tan - Rock",
      file: Track2
    },
    {
      name: "CallBack - Jazz",
      file: Track3
    }
  ],
  currentTrackIndex: null,
  isPlaying: false
};

const MusicPlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<musicPlayerState>(defaultValues);
  return <MusicPlayerContext.Provider value={{ state, setState }}>{children}</MusicPlayerContext.Provider>;
};

export { MusicPlayerContext, MusicPlayerProvider };
