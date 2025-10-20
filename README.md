# 🎵 MP3 Music Platform

A modern, lightweight music streaming platform built with React, TypeScript, and Vite. This project demonstrates advanced frontend development skills including state management, custom hooks, and responsive design.

![MP3 Platform](https://img.shields.io/badge/Status-In%20Development-yellow)
![React](https://img.shields.io/badge/React-18.x-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Vite](https://img.shields.io/badge/Vite-5.x-purple)

## 🚀 Overview

This music platform showcases a complete frontend application with audio playback. Built as a portfolio project to demonstrate proficiency in modern React development patterns and TypeScript implementation.

## ✨ Features

- **🎧 Audio Playback**: Play, pause, and navigate through tracks
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **🎨 Modern UI**: Clean, glassmorphism design with smooth animations
- **⚡ Performance**: Lightning-fast loading with Vite's hot module replacement
- **🔒 Type Safety**: Full TypeScript implementation for robust development

## 🛠️ Tech Stack

### Frontend Framework

- **React 18.x** - Component-based UI library with modern hooks
- **TypeScript 5.x** - Static type checking for enhanced development experience
- **Vite 5.x** - Next-generation frontend tooling for blazing fast development

### State Management

- **React Context API** - Global state management for music player
- **Custom Hooks** - Reusable logic with `useMusicPlayer` hook
- **React useState** - Local component state management

## 📁 Project Structure

```
mp3-platform/
├── src/
│   ├── app/
│   │   ├── hooks/
│   │   │   └── useMusicPlayer.tsx    # Custom music player hook
│   │   └── context/
│   │       └── MusicContext.tsx      # Global state context
│   ├── features/
│   │   └── components/
│   │       ├── MusicPlayer.tsx       # Main player component
│   │       └── TrackList.tsx         # Track listing component
│   ├── assets/
│   │   └── audio/                    # MP3 audio files
│   └── types/
│       └── audio.d.ts               # TypeScript declarations
├── public/
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/nguyhizthatgud/mp3-platform.git
   cd mp3-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Add your music files**

   ```bash
   # Place MP3 files in src/assets/audio/
   # Update MusicContext.tsx with your track information
   ```

4. **Start development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open browser**
   ```
   http://localhost:5173
   ```

### Building for Production

```bash
npm run build
# or
yarn build
```

## 🎯 Key Implementation Highlights

### Custom Hook Pattern

```typescript
const useMusicPlayer = () => {
  const ctx = useContext(MusicPlayerContext);
  // Type-safe context consumption with error handling
  // Returns typed interface for component consumption
};
```

### Type-Safe State Management

```typescript
interface MusicPlayerState {
  tracks: Track[];
  currentTrackIndex: number | null;
  isPlaying: boolean;
  audioPlayer: HTMLAudioElement;
}
```

### Responsive Component Architecture

- Modular component design with clear separation of concerns
- Props interface typing for component contracts
- Reusable UI patterns with consistent styling

## 🔧 Technical Decisions

- **Vite over Create React App**: Chosen for its superior performance and modern features like native ES modules and fast HMR.
- **TypeScript**: Ensures type safety and reduces runtime errors, enhancing code maintainability

## 🚧 Future Enhancements

- [ ] **Playlist Management**: Create and manage custom playlists
- [ ] **Volume Control**: Audio volume slider and mute functionality
- [ ] **Search & Filter**: Track search and genre filtering
- [ ] **Progress Bar**: Visual playback progress with scrubbing
- [ ] **Local Storage**: Persist user preferences and playback state
- [ ] **PWA Features**: Offline support and installable app
- [ ] **Testing Suite**: Unit and integration tests with Jest/RTL

## 📝 License

This project is created for portfolio purposes and educational use.

## 👨‍💻 Developer

By Huy Nguy

- LinkedIn: [linkedin.com/in/huy-nguy-654b9628b](https://linkedin.com/in/huy-nguy-654b9628b)
- GitHub: [github.com/nguyhizthatgud](https://github.com/nguyhizthatgud)

---

_Built with ❤️ using React, TypeScript, and modern web technologies_
