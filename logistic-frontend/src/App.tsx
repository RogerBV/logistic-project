import { useState } from 'react'
import './App.css'
import Sidebar from './components/sidebar'

function App() {
  const [activeView, setActiveView] = useState('home')

  return (
    <>
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView} 
      />
    </>
  )
}

export default App
