
export function renderPasswordResetSuccess() {
  return `
    <main class="min-h-dvh w-full
                 bg-[#191F59]
                 relative
                 overflow-hidden
                 px-6">

      <!-- BACK BUTTON -->
      <button
        id="passwordResetBack"
        type="button"
        aria-label="Go back"
        class="absolute top-[7.5dvh] left-6
               text-white hover:opacity-70
               transition-opacity"
      >
        <svg
          width="42"
          height="42"
          viewBox="0 0 42 42"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M25 6L10 21L25 36M11 21H36"
            stroke="white"
            stroke-width="3.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>


      <!-- SUCCESS CONTENT -->
      <section class="absolute
                      top-[28dvh]
                      left-0 right-0
                      flex flex-col
                      items-center
                      px-6">

        <!-- CIRCULAR CHECKMARK -->
        <div class="w-[132px] h-[132px]
                    sm:w-[150px] sm:h-[150px]
                    rounded-full
                    border-[3px]
                    border-white
                    flex items-center
                    justify-center">

          <svg
            width="82"
            height="82"
            viewBox="0 0 82 82"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M17 42
                 C22 46 28 53 32 57
                 C42 43 54 26 68 14"
              stroke="white"
              stroke-width="7"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

        </div>


        <!-- SUCCESS MESSAGE -->
        <h1 class="mt-[5dvh]
                   text-white
                   text-2xl sm:text-3xl
                   font-normal
                   text-center
                   leading-relaxed">
          Password reset
        </h1>

      </section>


      <!-- ACTION BUTTONS -->
      <section class="absolute
                      bottom-[16dvh]
                      left-0 right-0
                      w-full
                      max-w-[680px]
                      mx-auto
                      px-6 sm:px-10
                      flex flex-col
                      gap-7">

        <!-- LOGIN BUTTON -->
        <button
          id="passwordResetLogin"
          type="button"
          class="w-full h-[68px]
                 sm:h-[76px]
                 rounded-[15px]
                 bg-white
                 text-[#191F59]
                 text-xl sm:text-2xl
                 font-semibold
                 hover:bg-gray-100
                 active:scale-[0.99]
                 transition-all"
        >
          Login
        </button>


        <!-- CONTINUE BUTTON -->
        <button
          id="passwordResetContinue"
          type="button"
          class="w-full h-[68px]
                 sm:h-[76px]
                 rounded-[15px]
                 border-2 border-white
                 bg-transparent
                 text-white
                 text-xl sm:text-2xl
                 font-normal
                 hover:bg-white/10
                 active:scale-[0.99]
                 transition-all"
        >
          Continue
        </button>

      </section>

    </main>
  `;
}


// SETUP PASSWORD RESET SUCCESS PAGE
export function setupPasswordResetSuccess(
  onBack,
  onLogin,
  onContinue
) {

  // BACK BUTTON
  document
    .getElementById("passwordResetBack")
    ?.addEventListener("click", () => {
      onBack?.();
    });


  // LOGIN BUTTON
  document
    .getElementById("passwordResetLogin")
    ?.addEventListener("click", () => {
      onLogin?.();
    });


  // CONTINUE BUTTON
  document
    .getElementById("passwordResetContinue")
    ?.addEventListener("click", () => {
      onContinue?.();
    });

}
