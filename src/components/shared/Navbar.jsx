import { Bell, User, ChevronDown, Menu } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink } from "react-router-dom";

const NavLinks = [
  {
    title: "Home",
    route: "/",
  },
  {
    title: "Properties",
    route: "/properties",
  },
  {
    title: "Favourites",
    route: "/myFavourites",
  },
  {
    title: "My Appointments",
    route: "/myAppointments",
  },
];

const ActiveNavStyles = "font-semibold text-primary";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="flex items-center justify-between px-8 h-20 border-b border-[#C4C6CE]">
      {/* Left Hand Side */}
      <section className="flex items-center gap-2 md:gap-10">
        {/* Bar Icon for Mobile View */}
        <div className="lg:hidden block" onClick={() => setIsOpen(true)}>
          <Menu size={20} />
        </div>

        {/* Logo */}
        <img src="/Aqar-logo.png" alt="Aqar-logo-image" className="w-25" />

        {/* Nav Links */}
        <ul className="items-center gap-6 hidden lg:flex ">
          {NavLinks.map((link) => (
            <li key={link.route}>
              <NavLink
                to={link.route}
                end={link.route === "/"}
                className={({ isActive }) =>
                  `group cursor-pointer ${
                    isActive
                      ? ActiveNavStyles
                      : "text-subText hover:font-semibold hover:text-primary"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.title}
                    <span
                      className={`block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-secondary ${
                        isActive ? "max-w-full" : ""
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <AnimatePresence>
          {isOpen && (
            <>
              {/* Overlay */}
              <motion.div
                key="overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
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
                  duration: 0.3,
                  ease: "easeInOut",
                }}
                className="fixed left-0 top-0 bottom-0 z-50 w-80 bg-neutral"
              >
                {/* Logo */}
                <img
                  src="/Aqar-logo.png"
                  alt="Aqar-logo-image"
                  className="w-37.5"
                />

                <ul className="flex flex-col gap-6 w-60 p-5">
                  {NavLinks.map((link) => (
                    <li key={link.route}>
                      <NavLink
                        to={link.route}
                        end={link.route === "/"}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `group cursor-pointer ${
                            isActive
                              ? ActiveNavStyles
                              : "text-subText hover:font-semibold hover:text-primary"
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {link.title}
                            <span
                              className={`block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-secondary ${
                                isActive ? "max-w-full" : ""
                              }`}
                            />
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </section>

      {/* Right Hand Side */}
      <section className="flex items-center gap-4">
        <Bell />
        <Link to={"/profile"}>
          {/* User Profile Settings */}
          <div className="flex items-center gap-2">
            {/* User Icon */}
            <div className="bg-tertiary p-2 rounded-full">
              <User color="white" size={18} />
            </div>

            {/* Username + Role */}
            <div className="md:block hidden">
              <h3 className="text-[16px] font-semibold text-primary ">
                Pierre Bassem
              </h3>
              <span className="text-sm text-subText">Client</span>
            </div>

            <ChevronDown
              className="hover:rotate-180"
              color="#75777E"
              size={18}
            />
          </div>
        </Link>
      </section>
    </nav>
  );
}

export default Navbar;
