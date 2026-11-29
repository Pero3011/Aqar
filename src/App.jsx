import Navbar from "./components/shared/Navbar"
import './App.css'
import ProfilePage from "./features/profile/pages/ProfilePage"

function App() {
  return (
    <div>
      <Navbar />
      <div className="h-screen bg-neutral">
        <ProfilePage/>
      </div>
    </div>
  )
}

export default App
