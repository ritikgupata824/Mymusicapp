import React, { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../Songs";

export const DataContext = createContext();

function UserContext({ children }) {
  const audioRef = useRef(new Audio());
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // 🔹 Load song when index changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!songsData[index]) return;

    // Stop old song
    audio.pause();
    audio.src = songsData[index].song;
    audio.load();

    // Play automatically if was already playing
    if (isPlaying) {
      audio.play().catch((err) => console.warn("Autoplay blocked:", err));
    }
  }, [index]);

  // ✅ Play Song
  const playSong = () => {
    const audio = audioRef.current;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => console.warn("Play blocked:", err));
  };

  // ✅ Pause Song
  const pauseSong = () => {
    const audio = audioRef.current;
    audio.pause();
    setIsPlaying(false);
  };

  // ✅ Next Song
  const nextSong = () => {
    setIndex((prev) => (prev + 1) % songsData.length);
    setIsPlaying(true);
  };

  // ✅ Previous Song
  const prevSong = () => {
    setIndex((prev) => (prev - 1 + songsData.length) % songsData.length);
    setIsPlaying(true);
  };

  // ✅ When current song ends → move to next
  useEffect(() => {
    const audio = audioRef.current;
    const handleEnded = () => nextSong();
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  const value = {
    audioRef,
    index,
    setIndex,
    isPlaying,
    setIsPlaying,
    playSong,
    pauseSong,
    nextSong,
    prevSong,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export default UserContext;
