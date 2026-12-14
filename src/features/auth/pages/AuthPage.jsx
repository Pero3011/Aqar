import { useState } from "react";
import SignIn from "../components/SignIn";
import SignUp from "../components/SignUp";

const ActiveStyles = "bg-white text-navy";

function AuthPage() {
  const [auth, setAuth] = useState("sign-in");
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="flex w-full min-h-162.5 max-w-250 flex-col gap-0 rounded-3xl bg-white p-4 shadow-[0_20px_40px_rgba(0,0,0,0.2)] min-[801px]:flex-row min-[801px]:gap-6">
        <section className="flex min-h-105 flex-[1.05] flex-col rounded-2xl bg-linear-to-br from-navy to-navy-dark p-8 text-white min-[801px]:min-h-140">
          <div className="mb-8 flex items-center gap-2 font-bold">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M3 21V9l9-6 9 6v12M9 21v-6h6v6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Aqar</span>
          </div>

          <span className="inline-flex self-start items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase text-gold">
            <span className="h-2 w-2 rounded-full bg-gold" />
            {"Egypt's Premier Rental Portal"}
          </span>

          <h1 className="mt-8 text-[34px] leading-[1.1] min-[801px]:text-[44px]">
            Find the home that{" "}
            <em className="block not-italic text-gold">fits your life.</em>
          </h1>

          <p className="mt-5 max-w-95 text-sm leading-relaxed text-slate-300">
            Curated architectural apartments, penthouses, and gated sanctuary
            estates across Zamalek, New Cairo, Maadi, and Sheikh Zayed.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              Zamalek
            </span>
            <span className="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              New Cairo
            </span>
            <span className="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              Maadi
            </span>
            <span className="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              Sheikh Zayed
            </span>
          </div>

          <div className="mt-auto flex gap-8 pt-10">
            <div>
              <p className="text-xl font-bold text-gold">2,500+</p>
              <p className="text-[10px] uppercase text-slate-300">
                Verified Units
              </p>
            </div>
            <div>
              <p className="text-xl font-bold text-gold">98%</p>
              <p className="text-[10px] uppercase text-slate-300">
                Client Delight
              </p>
            </div>
            <div>
              <p className="text-xl font-bold text-gold">Instant</p>
              <p className="text-[10px] uppercase text-slate-300">3D V-Tours</p>
            </div>
          </div>
        </section>

        <section className="flex flex-1 items-center justify-center px-6 py-8 min-[801px]:px-6 min-[801px]:py-8">
          <div className="w-full max-w-95">
            <div className="flex rounded-xl bg-field p-1">
              <button
                onClick={() => setAuth("sign-in")}
                type="button"
                className={`flex-1 rounded-lg text-slate-500 py-2.5 font-bold ${
                  auth === "sign-in" ? ActiveStyles : ""
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setAuth("sign-up")}
                type="button"
                className={`flex-1 rounded-lg py-2.5 font-bold text-slate-500 ${
                  auth === "sign-up" ? ActiveStyles : ""
                }`}
              >
                Sign Up
              </button>
            </div>
            {auth === "sign-in" ? (
              <SignIn onSwitchToSignUp={() => setAuth("sign-up")} />
            ) : (
              <SignUp onSwitchToSignIn={() => setAuth("sign-in")} />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default AuthPage;
