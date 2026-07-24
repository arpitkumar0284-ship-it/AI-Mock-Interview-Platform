import { useState } from 'react'
import Navbar from "./components/Navbar";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Hero from "./components/Hero";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
     <div className="min-h-screen flex flex-col items-center justify-center">
      <Navbar />
      <Hero />
    </div>
  )
}

export default App
