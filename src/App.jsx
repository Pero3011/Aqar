import Navbar from "./components/shared/Navbar"
import './App.css'
import ProfilePage from "./features/profile/pages/ProfilePage"
import Footer from "./components/shared/Footer"

function App() {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-neutral">
        <ProfilePage/>
      </div>
      <Footer/>
    </div>
  )
}

export default App
