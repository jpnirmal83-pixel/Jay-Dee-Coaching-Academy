import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DataProvider } from './context/DataContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Exams from './pages/Exams'
import CoachingCenters from './pages/CoachingCenters'
import MockTests from './pages/MockTests'
import PreparationMaterials from './pages/PreparationMaterials'
import CurrentAffairs from './pages/CurrentAffairs'
import Register from './pages/Register'
import SignIn from './pages/SignIn'
import Admin from './pages/Admin'
import './App.css'

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/exams" element={<Exams />} />
              <Route path="/coaching-centers" element={<CoachingCenters />} />
              <Route path="/mock-tests" element={<MockTests />} />
              <Route path="/preparation-materials" element={<PreparationMaterials />} />
              <Route path="/current-affairs" element={<CurrentAffairs />} />
              <Route path="/register" element={<Register />} />
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DataProvider>
  )
}

export default App

