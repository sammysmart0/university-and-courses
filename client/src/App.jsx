import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, Link, data } from 'react-router-dom'
import Faculties from './pages/Faculties'
import axios from 'axios'
import Navbar from './components/Navbar';
import { use } from 'react'
import Sidebar from './components/Sidebar'
import CourseCard from './components/CourseCard'

const App = () => {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState([])
  const [error, setError] = useState(null)
  const [selectedFaculty, setSelectedFaculty] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get('https://university-api-cths.onrender.com/api/faculties/')
        setData(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDarkMode])

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar
        toggleDarkMode={toggleDarkMode}
        isDarkMode={isDarkMode}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <div className="flex max-w-[1600px] mx-auto">
        <Sidebar
          faculties={data}
          selectedFaculty={selectedFaculty}
          onSelectFaculty={setSelectedFaculty}
        />
        <main className="flex-1 ml-[280px] p-8 min-h-[calc(100vh-65px)]">
          <CourseCard
            selectedFaculty={selectedFaculty || data[0]}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </main>
      </div>
    </div>
  )
}

export default App