const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const authService = {
  async login(email, password) {
    // Stubbed auth call using API_BASE_URL placeholder until backend is wired
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (!email || !password) {
      throw new Error("Email and password are required.");
    }
    const isAdmin = email.toLowerCase().includes("admin");
    return {
      apiBaseUrl: API_BASE_URL,
      user: {
        name: isAdmin ? "Pierre Bassem" : "Karim Mansour",
        email,
        role: isAdmin ? "admin" : "client",
      },
    };
  },

  async register({ fullName, email, password }) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (!fullName || !email || !password) {
      throw new Error("All fields are required.");
    }
    return {
      apiBaseUrl: API_BASE_URL,
      user: {
        name: fullName,
        email,
        role: "client",
      },
    };
  },
};
