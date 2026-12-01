import { Search, Bell, ChevronDown, User, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import AdminSidebar from "../../../../components/shared/AdminSidebar";

function DashboardNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shadow-small">
      <section className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
        <button
          type="button"
          aria-label="Open navigation menu"
          className="md:hidden shrink-0 p-1.5 rounded-lg hover:bg-bgLight transition-colors"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={20} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              {/* Overlay */}
              <motion.div
                key="overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 z-40 bg-black/50"
              />

              {/* Sidebar */}
              <motion.aside
                key="sidebar"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{
                  type: "tween",
                  duration: 0.25,
                  ease: "easeInOut",
                }}
                className="fixed inset-y-0 left-0 z-50"
              >
                <AdminSidebar />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <div className="bg-bgLight flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-lg w-full max-w-xs sm:max-w-sm min-w-0">
          <Search size={18} className="text-subText shrink-0" />
          <motion.input
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            type="search"
            placeholder="Quick search properties, units, clients..."
            className="outline-none bg-transparent w-full min-w-0 text-sm"
          />
        </div>
      </section>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <button
          type="button"
          aria-label="Notifications"
          className="p-1.5 rounded-lg hover:bg-bgLight transition-colors"
        >
          <Bell size={20} />
        </button>
        <section>
          <Link to="/profile">
            {/* User Profile Settings */}
            <div className="flex items-center gap-2">
              {/* User Icon */}
              <div className="bg-tertiary p-2 rounded-full shrink-0">
                <User color="white" size={18} />
              </div>

              {/* Username + Role */}
              <div className="hidden md:block">
                <h3 className="text-sm font-semibold text-primary leading-tight">
                  Pierre Bassem
                </h3>
                <span className="text-xs text-subText">Admin</span>
              </div>

              <ChevronDown
                className="hidden sm:block transition-transform hover:rotate-180"
                color="#75777E"
                size={18}
              />
            </div>
          </Link>
        </section>
      </div>
    </nav>
  );
}

export default DashboardNav;
