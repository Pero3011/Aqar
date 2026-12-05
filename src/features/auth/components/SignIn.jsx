function SignIn() {
    return (
      <div>
        <h2 class="mt-8 text-lg font-bold">Welcome Back</h2>
        <p class="mb-5 mt-1 text-xs text-slate-500">
          Sign in to manage tours, saved villas, and applications.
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
            for="email"
            class="mb-1.5 mt-3 block text-[11px] font-bold text-slate-600"
          >
            Email Address
          </label>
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
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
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
            <a
              href="#"
              class="text-[11px] font-bold text-gold-dark no-underline"
            >
              Forgot Password?
            </a>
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
            Sign In to Portal
          </button>
        </form>

        <p class="mt-6 text-center text-xs text-slate-500">
          Don't have an account?{" "}
          <a href="#" class="font-bold text-gold-dark no-underline">
            Sign up
          </a>
        </p>
      </div>
    );
}

export default SignIn;