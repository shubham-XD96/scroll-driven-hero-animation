import './App.css'
import { ThemeProvider } from './context/ThemeContext'
import HeroSection from './components/HeroSection'

export default function App() {
  return (
    <ThemeProvider>
      <HeroSection />
    </ThemeProvider>
  )
}
