import AdminNav from "../../components/shared/AdminNav";
import AdminSidebar from "../../components/shared/AdminSidebar";
import Footer from "../../components/shared/Footer";
import AdminRouter from "../../routes/AdminRouter";

function Admin() {
  return (
    <div className="min-h-screen">
      {/* Sidebar */}
      <div className="hidden md:block">
        <AdminSidebar />
      </div>
      

      {/* Main Content */}
      <div className="md:ml-72 min-h-screen flex flex-col">
        <AdminNav/>
        <main className="flex-1">
          <AdminRouter />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Admin;
