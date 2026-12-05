import Navbar from "../../components/shared/Navbar";
import AppRouter from "../../routes/AppRouter";
import Footer from "../../components/shared/Footer";

function Client() {
    return (
      <div>
        <Navbar />
        {/* overflow-x-clip keeps full-bleed sections contained without
            creating a scroll container, which would break the sticky
            booking card on the property details page. */}
        <div className="py-6 px-6 min-h-screen bg-neutral overflow-x-clip">
          <div className="max-w-7xl m-auto">
            <AppRouter />
          </div>
        </div>
        <Footer />
      </div>
    );
}

export default Client;