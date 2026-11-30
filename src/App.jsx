import Navbar from "./components/shared/Navbar"
import './App.css'
import ProfilePage from "./features/profile/pages/ProfilePage"
import Footer from "./components/shared/Footer"
import AppRouter from "./routes/AppRouter"

function App() {
  return (
    <div>
      <Navbar />
      <div className="p-8 sm:px-6 lg:px-8 min-h-screen bg-neutral">
        <AppRouter />
      </div>
      <Footer />
    </div>
  );
}

export default App
