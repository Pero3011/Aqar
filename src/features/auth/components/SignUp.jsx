import {Mail, User} from "lucide-react"

function SignUp() {
    return (
      <div>
        <h2 class="mt-8 text-lg font-bold">Create Your Account</h2>
        <p class="mb-5 mt-1 text-xs text-slate-500">
          Unlock Egypt's certified private collection.
        </p>

        <div
          id="errorBox"
          class="mb-4 hidden rounded-md border-l-4 border-red-700 bg-red-50 px-3 py-2.5 text-xs text-red-700"
        >
          <strong>Authentication Failed</strong>
          <p id="errorText"></p>
        </div>

        <form id="loginForm">
          <label
            for="fname"
            class="mb-1.5 mt-3 block text-[11px] font-bold text-slate-600"
          >
            Full Name
          </label>
          <div class="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
            <User size={16}/>
            <input
              type="text"
              id="fname"
              placeholder="Karim Mansour"
              required
              class="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
            />
                </div>
                
          <label
            for="email"
            class="mb-1.5 mt-3 block text-[11px] font-bold text-slate-600"
          >
            Email Address
          </label>
          <div class="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
            <Mail size={16}/>
            <input
              type="email"
              id="email"
              placeholder="name@example.com"
              required
              class="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
            />
          </div>

          <div class="mt-3 flex items-center justify-between">
            <label for="password" class="text-[11px] font-bold text-slate-600">
              Password
            </label>
          </div>
          <div class="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              required
              class="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
            />
            <button
              type="button"
              id="togglePassword"
              class="cursor-pointer border-0 bg-transparent text-[11px] text-slate-500"
            >
              Show
            </button>
          </div>
          <div class="mt-3 flex items-center justify-between">
            <label for="password" class="text-[11px] font-bold text-slate-600">
              Confirm Password
            </label>
          </div>
          <div class="flex h-10 items-center gap-2 rounded-lg bg-field px-3 text-slate-500">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              required
              class="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none"
            />
            <button
              type="button"
              id="togglePassword"
              class="cursor-pointer border-0 bg-transparent text-[11px] text-slate-500"
            >
              Show
            </button>
          </div>

          <label class="my-4 flex items-center gap-2 text-xs text-slate-600">
            <input type="checkbox" id="remember" checked />
            Remember me for 30 days
          </label>

          <button
            type="submit"
            id="submitBtn"
            class="h-11 w-full cursor-pointer rounded-lg border-0 bg-navy font-bold text-white hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            Sign Up to Portal
          </button>
        </form>

        <p class="mt-6 text-center text-xs text-slate-500">
          I have an account?{" "}
          <a href="#" class="font-bold text-gold-dark no-underline">
            Sign In
          </a>
        </p>
      </div>
    );
}

export default SignUp;