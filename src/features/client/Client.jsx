import Navbar from "../../components/shared/Navbar";
import AppRouter from "../../routes/AppRouter";
import Footer from "../../components/shared/Footer";

function Client() {
    return (
      <div>
        <Navbar />
        <div className="py-6 px-6 min-h-screen bg-neutral overflow-hidden">
          <div className="max-w-7xl m-auto">
            <AppRouter />
          </div>
        </div>
        <Footer />
      </div>
    );
}

export default Client;