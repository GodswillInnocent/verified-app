
export function renderLogoutConfirmation() {
  return `
    <main class="min-h-dvh w-full
                 bg-[#191F59]
                 relative
                 overflow-hidden
                 px-6">

      <!-- LOGOUT CONFIRMATION MESSAGE -->
      <section class="absolute
                      top-[40dvh]
                      left-0 right-0
                      flex justify-center
                      items-center
                      px-8">

        <h1 class="text-white
                   text-2xl sm:text-3xl
                   font-normal
                   text-center
                   leading-[1.5]
                   max-w-[420px]">
          Are you sure you
          <br />
          want to log out?
        </h1>

      </section>


      <!-- ACTION BUTTONS -->
      <section class="absolute
                      bottom-[15dvh]
                      left-0 right-0
                      w-full
                      max-w-[680px]
                      mx-auto
                      px-6 sm:px-10
                      flex flex-col
                      gap-7">

        <!-- YES BUTTON -->
        <button
          id="confirmLogout"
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
          Yes
        </button>


        <!-- NO BUTTON -->
        <button
          id="cancelLogout"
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
          No
        </button>

      </section>

    </main>
  `;
}


// SETUP LOGOUT CONFIRMATION
export function setupLogoutConfirmation(
  onConfirm,
  onCancel
) {

  // YES: CONFIRM LOGOUT
  document
    .getElementById("confirmLogout")
    ?.addEventListener("click", () => {
      onConfirm?.();
    });


  // NO: CANCEL LOGOUT
  document
    .getElementById("cancelLogout")
    ?.addEventListener("click", () => {
      onCancel?.();
    });

}
