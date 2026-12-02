
import {
  renderCreateAccount,
  setupCreateAccount
} from "./components/create-account.js";

import {
  renderAccountSuccess,
  setupAccountSuccess
} from "./components/account-success.js";

import {
  renderVerifyAccount,
  setupVerifyAccount
} from "./components/verify-account.js";

import {
  renderLogin,
  setupLogin
} from "./components/login.js";

import {
  renderForgotPassword,
  setupForgotPassword
} from "./components/forgot-password.js";

import {
  renderResetCode,
  setupResetCode
} from "./components/reset-code.js";

import {
  renderCreateNewPassword,
  setupCreateNewPassword
} from "./components/create-new-password.js";

import {
  renderPasswordResetSuccess,
  setupPasswordResetSuccess
} from "./components/password-reset-success.js";

import {
  renderLogoutConfirmation,
  setupLogoutConfirmation
} from "./components/logout-confirmation.js";

import "./style.css";

import { verifiedBrand } from "./components/verified-brand.js";

import {
  setupOnboarding
} from "./components/onboarding.js";

const app = document.getElementById("app");


// DISPLAY LANDING PAGE
function showLanding() {
  app.innerHTML = `
    <main class="landing-page">
      ${verifiedBrand({
        size: 120,
        showTagline: true
      })}
    </main>
  `;

  document
    .querySelector(".landing-page")
    .addEventListener("click", () => {
      history.pushState(
        { page: "onboarding", slide: 0 },
        ""
      );

      showOnboarding(0);
    });
}


// DISPLAY ONBOARDING
function showOnboarding(slideIndex = 0) {
  setupOnboarding(showLanding, slideIndex);
}


// DISPLAY CREATE ACCOUNT PAGE
function showCreateAccount() {
  app.innerHTML = renderCreateAccount();

  setupCreateAccount(() => {
    history.pushState(
      { page: "verify-account" },
      ""
    );

    showVerifyAccount();
  });
}


// DISPLAY VERIFY ACCOUNT PAGE
function showVerifyAccount() {
  app.innerHTML = renderVerifyAccount();

  setupVerifyAccount(() => {
    history.pushState(
      { page: "account-success" },
      ""
    );

    showAccountSuccess();
  });
}


// DISPLAY LOGIN PAGE
function showLogin() {
  app.innerHTML = renderLogin();

  setupLogin(
    // BACK BUTTON
    () => {
      history.back();
    },

    // SIGN UP BUTTON
    () => {
      history.pushState(
        { page: "create-account" },
        ""
      );

      showCreateAccount();
    },

    // FORGOT PASSWORD
    () => {
      history.pushState(
        { page: "forgot-password" },
        ""
      );

      showForgotPassword();
    },

    // LOGIN SUBMISSION
    (email, password) => {
      alert(
        "Login authentication will be connected later."
      );
    }
  );
}


// DISPLAY FORGOT PASSWORD PAGE
function showForgotPassword() {
  app.innerHTML = renderForgotPassword();

  setupForgotPassword(
    // BACK TO LOGIN
    () => {
      history.back();
    },

    // SUBMIT EMAIL
    (email) => {
      history.pushState(
        {
          page: "reset-code",
          email: email
        },
        ""
      );

      showResetCode();
    }
  );
}


// DISPLAY PASSWORD RESET CODE PAGE
function showResetCode() {
  app.innerHTML = renderResetCode();

  setupResetCode(
    // BACK TO FORGOT PASSWORD
    () => {
      history.back();
    },

    // VERIFY RESET CODE
    (code) => {
      history.pushState(
        {
          page: "create-new-password",
          resetCode: code
        },
        ""
      );

      showCreateNewPassword();
    }
  );
}


// DISPLAY CREATE NEW PASSWORD PAGE
function showCreateNewPassword() {
  app.innerHTML = renderCreateNewPassword();

  setupCreateNewPassword(
    // RESET PASSWORD
    (newPassword) => {
      history.pushState(
        { page: "password-reset-success" },
        ""
      );

      showPasswordResetSuccess();
    }
  );
}


// DISPLAY PASSWORD RESET SUCCESS PAGE
function showPasswordResetSuccess() {
  app.innerHTML = renderPasswordResetSuccess();

  setupPasswordResetSuccess(
    // BACK BUTTON
    () => {
      history.back();
    },

    // LOGIN BUTTON
    () => {
      history.pushState(
        { page: "login" },
        ""
      );

      showLogin();
    },

    // CONTINUE BUTTON
    () => {
      history.pushState(
        { page: "login" },
        ""
      );

      showLogin();
    }
  );
}


// DISPLAY ACCOUNT SUCCESS PAGE
function showAccountSuccess() {
  app.innerHTML = renderAccountSuccess();

  setupAccountSuccess(
    // BACK BUTTON
    () => {
      history.back();
    },

    // LOGIN BUTTON
    () => {
      history.pushState(
        { page: "login" },
        ""
      );

      showLogin();
    },

    // CONTINUE BUTTON
    () => {
      alert("Your next page will be connected here.");
    }
  );
}


// DISPLAY LOGOUT CONFIRMATION PAGE
function showLogoutConfirmation() {
  app.innerHTML = renderLogoutConfirmation();

  setupLogoutConfirmation(
    // YES: LOG OUT
    () => {
      history.replaceState(
        { page: "landing" },
        ""
      );

      showLanding();
    },

    // NO: CANCEL LOGOUT
    () => {
      history.back();
    }
  );
}


// HANDLE BROWSER BACK AND FORWARD BUTTONS
window.addEventListener("popstate", (event) => {
  const page = event.state?.page;

  if (page === "onboarding") {
    showOnboarding(event.state.slide ?? 0);

  } else if (page === "create-account") {
    showCreateAccount();

  } else if (page === "verify-account") {
    showVerifyAccount();

  } else if (page === "account-success") {
    showAccountSuccess();

  } else if (page === "forgot-password") {
    showForgotPassword();

  } else if (page === "reset-code") {
    showResetCode();

  } else if (page === "create-new-password") {
    showCreateNewPassword();

  } else if (page === "password-reset-success") {
    showPasswordResetSuccess();

  } else if (page === "logout-confirmation") {
    showLogoutConfirmation();

  } else if (page === "login") {
    showLogin();

  } else {
    showLanding();
  }
});


// SET INITIAL PAGE
history.replaceState(
  { page: "landing" },
  ""
);

showLanding();
