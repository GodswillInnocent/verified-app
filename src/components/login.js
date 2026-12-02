
export function renderLogin() {
  return `
    <main class="min-h-dvh w-full bg-white
                 flex flex-col items-center
                 px-6 relative">

      <section class="w-full max-w-[620px] text-left">

        <!-- BACK BUTTON -->
        <button
          id="loginBack"
          type="button"
          aria-label="Go back"
          class="mt-[7.5dvh] block mr-auto
                 text-[#171F59]"
        >
          <svg width="44" height="44" viewBox="0 0 44 44"
               fill="none" aria-hidden="true">
            <path
              d="M26 6L10 22L26 38M11 22H38"
              stroke="#191F59"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <!-- HEADING -->
        <h1 class="mt-[5dvh] w-full text-left
                   text-[#191F59] text-3xl font-semibold">
          Login
        </h1>

        <!-- LOGIN FORM -->
        <form id="loginForm"
              class="mt-[8dvh] w-full text-left">

          <!-- EMAIL -->
          <div>
            <label
              for="loginEmail"
              class="block w-full text-left
                     text-[#191F59]
                     text-lg sm:text-xl mb-4"
            >
              E-mail
            </label>

            <input
              id="loginEmail"
              type="email"
              placeholder="Enter email address"
              autocomplete="email"
              required
              class="w-full h-[76px] px-7
                     border-2 border-[#D9DCE5]
                     rounded-[18px]
                     text-[#191F59] text-base sm:text-lg
                     outline-none
                     focus:border-[#191F59]
                     placeholder:text-[#A7A7AD]"
            />
          </div>

          <!-- PASSWORD -->
          <div class="mt-10">

            <label
              for="loginPassword"
              class="block w-full text-left
                     text-[#191F59]
                     text-lg sm:text-xl mb-4"
            >
              Password
            </label>

            <div class="relative">

              <input
                id="loginPassword"
                type="password"
                placeholder="Enter password"
                autocomplete="current-password"
                required
                class="w-full h-[76px] px-7 pr-16
                       border-2 border-[#D9DCE5]
                       rounded-[18px]
                       text-[#191F59] text-base sm:text-lg
                       outline-none
                       focus:border-[#191F59]
                       placeholder:text-[#A7A7AD]"
              />

              <button
                type="button"
                id="toggleLoginPassword"
                aria-label="Show password"
                class="absolute right-5 top-1/2
                       -translate-y-1/2 text-[#B9BBC2]"
              >
                <svg
                  id="loginEyeIcon"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 3L21 21M10.6 10.6
                       A2 2 0 0013.4 13.4
                       M9.9 5.2A10.8 10.8 0 0112 5
                       C17 5 20.5 12 20.5 12
                       A15 15 0 0117.5 16.1
                       M6.2 6.2A15.5 15.5 0 003.5 12
                       S7 19 12 19
                       C13.5 19 14.8 18.6 16 17.9"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>

            </div>

          </div>

          <!-- FORGOT PASSWORD -->
          <div class="flex justify-end mt-7">
            <button
              id="forgotPassword"
              type="button"
              class="text-[#191F59]
                     text-base sm:text-lg"
            >
              Forgot password?
            </button>
          </div>

          <!-- LOGIN BUTTON -->
          <button
            type="submit"
            class="w-full h-[76px] mt-[12dvh]
                   rounded-[16px]
                   bg-[#191F59] text-white
                   text-xl sm:text-2xl
                   font-medium
                   hover:bg-[#252D70]
                   transition-colors"
          >
            Login
          </button>

          <p
            id="loginMessage"
            class="mt-3 text-sm text-center"
            aria-live="polite"
          ></p>

        </form>

        <!-- DIVIDER -->
        <div class="flex items-center gap-6
                    mt-[12dvh]">

          <div class="flex-1 h-px bg-[#8589AA]"></div>

          <span class="text-[#17365C] text-xl">Or</span>

          <div class="flex-1 h-px bg-[#8589AA]"></div>

        </div>

        <!-- SOCIAL LOGIN -->
        <div class="flex items-center justify-center
                    gap-9 mt-[12dvh]">

          <!-- GOOGLE -->
          <button
            type="button"
            class="social-login"
            data-provider="Google"
            aria-label="Continue with Google"
          >
            <svg viewBox="0 0 48 48" width="58" height="58">
              <path fill="#4285F4"
                d="M43.6 24.5c0-1.5-.1-3-.4-4.5H24v8.5h11a9.4 9.4 0 01-4.1 6.2v5.1h6.7c3.9-3.6 6-8.9 6-15.3Z"/>
              <path fill="#34A853"
                d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.7-5.1c-1.8 1.2-4.1 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2H5.9v5.3A20 20 0 0024 44Z"/>
              <path fill="#FBBC05"
                d="M12.8 27.9a12 12 0 010-7.8v-5.3H5.9a20 20 0 000 18.4l6.9-5.3Z"/>
              <path fill="#EA4335"
                d="M24 11.9c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.8 29.5 4 24 4A20 20 0 005.9 14.8l6.9 5.3c1.6-4.7 6-8.2 11.2-8.2Z"/>
            </svg>
          </button>

          <!-- FACEBOOK -->
          <button
            type="button"
            class="social-login"
            data-provider="Facebook"
            aria-label="Continue with Facebook"
          >
            <svg viewBox="0 0 48 48" width="58" height="58">
              <circle cx="24" cy="24" r="23" fill="#1877F2"/>
              <path fill="white"
                d="M27.2 43V26.2h5.6l.8-6.6h-6.4v-4.2c0-1.9.5-3.2 3.2-3.2h3.4V6.3c-.6-.1-2.7-.3-5.1-.3-5.1 0-8.6 3.1-8.6 8.9v4.7h-5.8v6.6h5.8V43h7.1Z"/>
            </svg>
          </button>

          <!-- APPLE -->
          <button
            type="button"
            class="social-login"
            data-provider="Apple"
            aria-label="Continue with Apple"
          >
            <svg viewBox="0 0 48 48" width="58" height="58">
              <path fill="#000"
                d="M32.4 25.2c0-5 4.1-7.4 4.3-7.5-2.3-3.4-5.9-3.9-7.2-3.9-3.1-.3-6.1 1.8-7.7 1.8-1.7 0-4.2-1.8-6.8-1.7-3.5.1-6.7 2-8.5 5.1-3.6 6.2-.9 15.3 2.6 20.3 1.7 2.4 3.6 5.1 6.2 5 2.5-.1 3.5-1.6 6.6-1.6s4 1.6 6.7 1.6c2.8 0 4.5-2.4 6.1-4.9 1.9-2.8 2.7-5.6 2.7-5.8-.1 0-5-1.9-5-8.4ZM27.3 10.5c1.4-1.7 2.4-4.1 2.1-6.5-2.1.1-4.7 1.4-6.2 3.1-1.3 1.5-2.5 3.9-2.2 6.2 2.3.2 4.8-1.2 6.3-2.8Z"/>
            </svg>
          </button>

        </div>

        <!-- SIGN UP LINK -->
        <p class="text-center text-[#191F59]
                  text-base sm:text-lg font-medium
                  mt-[22dvh] pb-10">

          Don’t have an account?

          <button
            id="loginSignUp"
            type="button"
            class="text-[#31B6A4] font-semibold"
          >
            Sign up
          </button>

        </p>

      </section>
    </main>
  `;
}


export function setupLogin(
  onBack,
  onSignUp,
  onForgotPassword,
  onLogin
) {
  const passwordInput =
    document.getElementById("loginPassword");

  const togglePassword =
    document.getElementById("toggleLoginPassword");

  const eyeIcon =
    document.getElementById("loginEyeIcon");

  const loginForm =
    document.getElementById("loginForm");

  const loginMessage =
    document.getElementById("loginMessage");

  document.getElementById("loginBack")
    ?.addEventListener("click", () => onBack?.());

  document.getElementById("loginSignUp")
    ?.addEventListener("click", () => onSignUp?.());

  document.getElementById("forgotPassword")
    ?.addEventListener("click", () => onForgotPassword?.());

  // SHOW / HIDE PASSWORD
  togglePassword?.addEventListener("click", () => {
    const isPassword =
      passwordInput.type === "password";

    passwordInput.type =
      isPassword ? "text" : "password";

    togglePassword.setAttribute(
      "aria-label",
      isPassword ? "Hide password" : "Show password"
    );

    eyeIcon.innerHTML = isPassword
      ? `<path d="M2 12S5.5 5 12 5s10 7 10 7-3.5 7-10 7S2 12 2 12Z"
           stroke="currentColor" stroke-width="1.8"/>
         <circle cx="12" cy="12" r="3"
           stroke="currentColor" stroke-width="1.8"/>`
      : `<path d="M3 3L21 21M10.6 10.6
           A2 2 0 0013.4 13.4
           M9.9 5.2A10.8 10.8 0 0112 5
           C17 5 20.5 12 20.5 12
           A15 15 0 0117.5 16.1
           M6.2 6.2A15.5 15.5 0 003.5 12
           S7 19 12 19
           C13.5 19 14.8 18.6 16 17.9"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round"/>`;
  });

  // LOGIN FORM
  loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!loginForm.reportValidity()) return;

    onLogin?.(
      document.getElementById("loginEmail").value,
      passwordInput.value
    );
  });

  // SOCIAL LOGIN PLACEHOLDERS
  document.querySelectorAll(".social-login")
    .forEach(button => {
      button.addEventListener("click", () => {
        loginMessage.textContent =
          `${button.dataset.provider} sign-in will be connected later.`;

        loginMessage.className =
          "mt-3 text-sm text-center text-[#191F59]";
      });
    });
}
