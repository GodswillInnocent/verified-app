
export function renderCreateNewPassword() {
  return `
    <main class="min-h-dvh w-full bg-white
                 flex flex-col items-center
                 px-6 relative">

      <section class="w-full max-w-[620px]">

        <!-- HEADING -->
        <h1 class="mt-[13dvh] text-center
                   text-[#191F59]
                   text-2xl sm:text-3xl
                   font-semibold">
          Create New Password
        </h1>

        <!-- INSTRUCTIONS -->
        <div class="mt-[4.5dvh] text-center
                    text-[#777D8D]
                    text-base sm:text-xl
                    leading-[1.6]">

          <p>
            Please enter and confirm your new
            <br class="hidden sm:block" />
            password.
          </p>

          <p class="mt-4">
            You will need to login after you reset.
          </p>

        </div>

        <!-- PASSWORD FORM -->
        <form id="newPasswordForm"
              class="mt-[7dvh] w-full">

          <!-- PASSWORD -->
          <div>

            <label
              for="newPassword"
              class="block text-left
                     text-[#191F59]
                     text-base sm:text-lg
                     font-medium mb-4"
            >
              Password
            </label>

            <div class="relative">

              <input
                id="newPassword"
                type="password"
                placeholder="Enter password"
                autocomplete="new-password"
                minlength="8"
                required
                class="w-full h-[70px] px-6 pr-16
                       border-2 border-[#D9DCE5]
                       rounded-[17px]
                       bg-white
                       text-[#191F59]
                       text-base sm:text-lg
                       outline-none
                       focus:border-[#191F59]
                       placeholder:text-[#A7A7AD]"
              />

              <button
                type="button"
                class="absolute right-5 top-1/2
                       -translate-y-1/2
                       text-[#B9BBC2]"
                data-password-toggle="newPassword"
                aria-label="Show password"
              >
                ${eyeOffIcon()}
              </button>

            </div>

          </div>

          <!-- CONFIRM PASSWORD -->
          <div class="mt-8">

            <label
              for="confirmNewPassword"
              class="block text-left
                     text-[#191F59]
                     text-base sm:text-lg
                     font-medium mb-4"
            >
              Confirm Password
            </label>

            <div class="relative">

              <input
                id="confirmNewPassword"
                type="password"
                placeholder="Enter confirm password"
                autocomplete="new-password"
                minlength="8"
                required
                class="w-full h-[70px] px-6 pr-16
                       border-2 border-[#D9DCE5]
                       rounded-[17px]
                       bg-white
                       text-[#191F59]
                       text-base sm:text-lg
                       outline-none
                       focus:border-[#191F59]
                       placeholder:text-[#A7A7AD]"
              />

              <button
                type="button"
                class="absolute right-5 top-1/2
                       -translate-y-1/2
                       text-[#B9BBC2]"
                data-password-toggle="confirmNewPassword"
                aria-label="Show password"
              >
                ${eyeOffIcon()}
              </button>

            </div>

          </div>

          <!-- PASSWORD REQUIREMENT -->
          <p class="mt-8 text-left
                    text-[#17365C]
                    text-sm sm:text-base">
            must contain 8 char. and match
          </p>

          <!-- ERROR MESSAGE -->
          <p
            id="newPasswordMessage"
            class="mt-3 text-sm text-left"
            aria-live="polite"
          ></p>

          <!-- RESET PASSWORD BUTTON -->
          <button
            type="submit"
            class="w-full h-[70px] sm:h-[76px]
                   mt-[37dvh]
                   rounded-[15px]
                   bg-[#191F59]
                   text-white
                   text-xl sm:text-2xl
                   font-medium
                   hover:bg-[#252D70]
                   active:scale-[0.99]
                   transition-all"
          >
            Reset Password
          </button>

        </form>

      </section>

    </main>
  `;
}


// PASSWORD VISIBILITY ICON
function eyeOffIcon() {
  return `
    <svg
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
  `;
}


// SETUP CREATE NEW PASSWORD
export function setupCreateNewPassword(onReset) {
  const form =
    document.getElementById("newPasswordForm");

  const passwordInput =
    document.getElementById("newPassword");

  const confirmInput =
    document.getElementById("confirmNewPassword");

  const message =
    document.getElementById("newPasswordMessage");


  // SHOW / HIDE PASSWORD
  document.querySelectorAll("[data-password-toggle]")
    .forEach(button => {

      button.addEventListener("click", () => {
        const inputId =
          button.dataset.passwordToggle;

        const input =
          document.getElementById(inputId);

        const isPassword =
          input.type === "password";

        input.type =
          isPassword ? "text" : "password";

        button.setAttribute(
          "aria-label",
          isPassword ? "Hide password" : "Show password"
        );

        button.innerHTML = isPassword
          ? `
            <svg width="28" height="28"
                 viewBox="0 0 24 24" fill="none">
              <path
                d="M2 12S5.5 5 12 5s10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                stroke="currentColor"
                stroke-width="1.8"
              />
              <circle cx="12" cy="12" r="3"
                stroke="currentColor"
                stroke-width="1.8"
              />
            </svg>
          `
          : eyeOffIcon();
      });

    });


  // PASSWORD MATCHING
  function checkPasswords() {
    const password = passwordInput.value;
    const confirmation = confirmInput.value;

    confirmInput.setCustomValidity("");

    if (password.length > 0 && password.length < 8) {
      confirmInput.setCustomValidity(
        "Password must contain at least 8 characters."
      );

      return false;
    }

    if (
      confirmation.length > 0 &&
      password !== confirmation
    ) {
      confirmInput.setCustomValidity(
        "Passwords do not match."
      );

      return false;
    }

    return true;
  }


  passwordInput.addEventListener("input", () => {
    checkPasswords();
    message.textContent = "";
  });

  confirmInput.addEventListener("input", () => {
    checkPasswords();
    message.textContent = "";
  });


  // RESET PASSWORD FORM
  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    checkPasswords();

    if (!form.reportValidity()) {
      return;
    }

    if (passwordInput.value !== confirmInput.value) {
      message.textContent =
        "Your passwords do not match.";

      message.className =
        "mt-3 text-sm text-left text-red-600";

      return;
    }

    onReset?.(passwordInput.value);
  });
}
