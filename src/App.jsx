import { useState } from 'react'
import AudioPlayer from './components/AudioPlayer'
import './App.css'
import Track from "./assets/SET2025.mp3";

function App() {

  return (
    <>
    <AudioPlayer audioFile={Track}/>
    </>
  )
}

export default App
