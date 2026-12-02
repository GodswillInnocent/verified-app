
export function renderResetCode() {
  return `
    <main class="min-h-dvh w-full bg-white
                 flex flex-col items-center
                 px-6 relative">

      <section class="w-full max-w-[620px]">

        <!-- BACK BUTTON -->
        <button
          id="resetCodeBack"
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
        <h1 class="mt-[4dvh] text-center
                   text-[#191F59]
                   text-2xl sm:text-3xl
                   font-semibold">
          Verify Account
        </h1>

        <!-- INSTRUCTIONS -->
        <p class="mt-[5dvh] text-center
                  text-[#191F59]
                  text-base sm:text-xl
                  leading-[1.55]">
          Code has been sent to registered email
          <br />
          Enter the code to verify your account.
        </p>

        <!-- ENTER CODE LABEL -->
        <h2 class="mt-[8dvh] text-center
                   text-[#17365C]
                   text-lg sm:text-xl
                   font-medium">
          Enter Code
        </h2>

        <!-- OTP INPUTS -->
        <div class="flex justify-center items-center
                    gap-3 sm:gap-5
                    mt-[6dvh]">

          ${[1, 2, 3, 4].map((number) => `
            <input
              type="text"
              inputmode="numeric"
              maxlength="1"
              pattern="[0-9]"
              autocomplete="${number === 1 ? "one-time-code" : "off"}"
              aria-label="Verification digit ${number}"
              class="reset-otp-input
                     w-[58px] h-[58px]
                     sm:w-[76px] sm:h-[76px]
                     rounded-full
                     border border-[#8589AA]
                     bg-white text-center
                     text-2xl sm:text-3xl
                     text-[#171F58]
                     font-medium
                     outline-none
                     focus:border-2
                     focus:border-[#171F58]
                     transition-all"
            />
          `).join("")}

        </div>

        <!-- RESEND CODE -->
        <div class="mt-[8dvh] text-center">

          <div class="flex flex-wrap
                      justify-center items-center
                      gap-2 text-sm sm:text-lg">

            <span class="text-[#17365C] font-medium">
              Didn’t Receive Code?
            </span>

            <button
              id="resetResendCode"
              type="button"
              disabled
              class="text-[#999999] font-medium
                     disabled:cursor-not-allowed
                     enabled:text-[#31B6A4]"
            >
              Resend Code
            </button>

          </div>

          <p
            id="resetCountdown"
            class="mt-3 text-[#17365C]
                   text-sm sm:text-lg"
            aria-live="polite"
          >
            Resend code in 00:59
          </p>

          <p
            id="resetResendMessage"
            class="mt-2 text-xs text-gray-500"
            aria-live="polite"
          ></p>

        </div>

      </section>

      <!-- VERIFY BUTTON -->
      <div class="w-full max-w-[620px]
                  mt-auto pb-[13dvh]">

        <button
          id="resetVerifyButton"
          type="button"
          class="w-full h-[64px] sm:h-[76px]
                 rounded-[15px]
                 bg-[#191F59]
                 text-white
                 text-xl sm:text-2xl
                 font-medium
                 hover:bg-[#252D70]
                 active:scale-[0.99]
                 transition-all"
        >
          Verify
        </button>

        <p
          id="resetVerifyMessage"
          class="mt-3 text-sm text-center"
          aria-live="polite"
        ></p>

      </div>

    </main>
  `;
}


export function setupResetCode(
  onBack,
  onVerified
) {
  const inputs = [
    ...document.querySelectorAll(".reset-otp-input")
  ];

  const backButton =
    document.getElementById("resetCodeBack");

  const verifyButton =
    document.getElementById("resetVerifyButton");

  const resendButton =
    document.getElementById("resetResendCode");

  const countdownText =
    document.getElementById("resetCountdown");

  const resendMessage =
    document.getElementById("resetResendMessage");

  const verifyMessage =
    document.getElementById("resetVerifyMessage");


  // BACK BUTTON
  backButton?.addEventListener("click", () => {
    onBack?.();
  });


  // OTP INPUT BEHAVIOUR
  inputs.forEach((input, index) => {

    input.addEventListener("input", () => {
      input.value = input.value
        .replace(/\D/g, "")
        .slice(0, 1);

      verifyMessage.textContent = "";

      if (input.value && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }
    });


    input.addEventListener("keydown", (event) => {

      if (
        event.key === "Backspace" &&
        !input.value &&
        index > 0
      ) {
        inputs[index - 1].focus();
      }

      if (
        event.key === "ArrowLeft" &&
        index > 0
      ) {
        inputs[index - 1].focus();
      }

      if (
        event.key === "ArrowRight" &&
        index < inputs.length - 1
      ) {
        inputs[index + 1].focus();
      }
    });


    // PASTE COMPLETE OTP
    input.addEventListener("paste", (event) => {
      event.preventDefault();

      const pastedCode = event.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, 4);

      pastedCode.split("").forEach((digit, digitIndex) => {
        if (inputs[digitIndex]) {
          inputs[digitIndex].value = digit;
        }
      });

      const nextEmpty = inputs.find(
        field => !field.value
      );

      if (nextEmpty) {
        nextEmpty.focus();
      } else {
        inputs[inputs.length - 1].focus();
      }
    });

  });


  // VERIFY BUTTON
  verifyButton?.addEventListener("click", () => {

    const code = inputs
      .map(input => input.value)
      .join("");

    if (code.length !== 4) {
      verifyMessage.textContent =
        "Please enter all four digits.";

      verifyMessage.className =
        "mt-3 text-sm text-center text-red-600";

      return;
    }

    onVerified?.(code);
  });


  // RESEND COUNTDOWN
  let remainingSeconds = 59;
  let countdownTimer;

  function updateCountdown() {
    const minutes = Math.floor(
      remainingSeconds / 60
    );

    const seconds = remainingSeconds % 60;

    countdownText.textContent =
      `Resend code in ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }


  function startCountdown() {
    clearInterval(countdownTimer);

    remainingSeconds = 59;

    resendButton.disabled = true;

    resendButton.classList.remove(
      "text-[#31B6A4]"
    );

    resendButton.classList.add(
      "text-[#999999]"
    );

    updateCountdown();

    countdownTimer = setInterval(() => {
      remainingSeconds--;

      updateCountdown();

      if (remainingSeconds <= 0) {
        clearInterval(countdownTimer);

        countdownText.textContent = "";

        resendButton.disabled = false;
      }

    }, 1000);
  }


  // RESEND BUTTON
  resendButton?.addEventListener("click", () => {

    resendMessage.textContent =
      "Password reset code resend will be connected later.";

    startCountdown();
  });


  startCountdown();
}
