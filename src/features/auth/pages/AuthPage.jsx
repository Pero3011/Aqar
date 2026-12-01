import { useState } from "react";
import SignIn from "../components/SignIn";
import SignUp from "../components/SignUp";

const ActiveStyles = "bg-white text-navy";

function AuthPage() {
  const [auth, setAuth] = useState("sign-in");
  return (
    <main class="flex min-h-screen items-center justify-center p-4">
      <div class="flex w-full min-h-162.5 max-w-250 flex-col gap-0 rounded-3xl bg-white p-4 shadow-[0_20px_40px_rgba(0,0,0,0.2)] min-[801px]:flex-row min-[801px]:gap-6">
        <section class="flex min-h-105 flex-[1.05] flex-col rounded-2xl bg-linear-to-br from-navy to-navy-dark p-8 text-white min-[801px]:min-h-140">
          <div class="mb-8 flex items-center gap-2 font-bold">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path
                d="M3 21V9l9-6 9 6v12M9 21v-6h6v6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span>Aqar</span>
          </div>

          <span class="inline-flex self-start items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase text-gold">
            <span class="h-2 w-2 rounded-full bg-gold"></span>
            Egypt's Premier Rental Portal
          </span>

          <h1 class="mt-8 text-[34px] leading-[1.1] min-[801px]:text-[44px]">
            Find the home that{" "}
            <em class="block not-italic text-gold">fits your life.</em>
          </h1>

          <p class="mt-5 max-w-95 text-sm leading-relaxed text-slate-300">
            Curated architectural apartments, penthouses, and gated sanctuary
            estates across Zamalek, New Cairo, Maadi, and Sheikh Zayed.
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            <span class="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              Zamalek
            </span>
            <span class="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              New Cairo
            </span>
            <span class="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              Maadi
            </span>
            <span class="rounded-full bg-black/40 px-3 py-1 text-[11px]">
              Sheikh Zayed
            </span>
          </div>

          <div class="mt-auto flex gap-8 pt-10">
            <div>
              <p class="text-xl font-bold text-gold">2,500+</p>
              <p class="text-[10px] uppercase text-slate-300">Verified Units</p>
            </div>
            <div>
              <p class="text-xl font-bold text-gold">98%</p>
              <p class="text-[10px] uppercase text-slate-300">Client Delight</p>
            </div>
            <div>
              <p class="text-xl font-bold text-gold">Instant</p>
              <p class="text-[10px] uppercase text-slate-300">3D V-Tours</p>
            </div>
          </div>
        </section>

        <section class="flex flex-1 items-center justify-center px-6 py-8 min-[801px]:px-6 min-[801px]:py-8">
          <div class="w-full max-w-95">
            <div class="flex rounded-xl bg-field p-1">
              <button
                onClick={() => setAuth("sign-in")}
                type="button"
                class={`flex-1 rounded-lg text-slate-500 py-2.5 font-bold ${auth === "sign-in" ? ActiveStyles : ""}`}
              >
                Sign In
              </button>
              <button
                onClick={() => setAuth("sign-up")}
                type="button"
                class={`flex-1 rounded-lg py-2.5 font-bold text-slate-500 ${auth === "sign-up" ? ActiveStyles : ""}`}
              >
                Sign Up
              </button>
            </div>
            {auth === "sign-in" ? <SignIn /> : <SignUp />}
          </div>
        </section>
      </div>
    </main>
  );
}

export default AuthPage;
