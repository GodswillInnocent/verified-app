
export function renderForgotPassword() {
  return `
    <main class="min-h-dvh w-full bg-white
                 flex flex-col items-center
                 px-6 relative">

      <section class="w-full max-w-[620px]">

        <!-- BACK BUTTON -->
        <button
          id="forgotBack"
          type="button"
          aria-label="Go back"
          class="mt-[7.5dvh] block mr-auto
                 text-[#191F59]"
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
          >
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
        <h1 class="mt-[4dvh] w-full text-left
                   text-[#191F59]
                   text-2xl sm:text-3xl
                   font-semibold">
          Forgot Password
        </h1>

        <!-- INSTRUCTIONS -->
        <p class="mt-[4.5dvh] text-center
                  text-[#777D8D]
                  text-base sm:text-xl
                  leading-[1.7]">
          No worries! Enter your email address below and we
          <br class="hidden sm:block" />
          will send you a code to reset password.
        </p>

        <!-- EMAIL FORM -->
        <form id="forgotPasswordForm"
              class="mt-[6.5dvh] w-full">

          <label
            for="forgotEmail"
            class="block w-full text-left
                   text-[#191F59]
                   text-lg sm:text-xl mb-4"
          >
            E-mail
          </label>

          <input
            id="forgotEmail"
            type="email"
            placeholder="Enter email address"
            autocomplete="email"
            required
            class="w-full h-[76px] px-6
                   border-2 border-[#D9DCE5]
                   rounded-[18px]
                   bg-white
                   text-[#191F59]
                   text-base sm:text-lg
                   outline-none
                   focus:border-[#191F59]
                   placeholder:text-[#A7A7AD]"
          />

          <!-- SUBMIT BUTTON -->
          <button
            type="submit"
            class="w-full h-[70px] sm:h-[76px]
                   mt-[10dvh]
                   rounded-[15px]
                   bg-[#191F59]
                   text-white
                   text-xl sm:text-2xl
                   font-medium
                   hover:bg-[#252D70]
                   transition-colors"
          >
            Submit
          </button>

          <p
            id="forgotMessage"
            class="mt-4 text-sm text-center"
            aria-live="polite"
          ></p>

        </form>

      </section>
    </main>
  `;
}


export function setupForgotPassword(
  onBack,
  onSubmit
) {
  const backButton =
    document.getElementById("forgotBack");

  const form =
    document.getElementById("forgotPasswordForm");

  backButton?.addEventListener("click", () => {
    onBack?.();
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const email =
      document.getElementById("forgotEmail").value.trim();

    onSubmit?.(email);
  });
}
