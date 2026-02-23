// Holiday theme catalog used by both pages.
const HOLIDAYS = {
  normal: {
    id: "normal",
    name: "Normal Day",
    greeting: "Welcome Back",
    tagline: "A calm, productive day",
    bg: "./assets/holiday-normal.svg",
    accent: "#22d3ee",
    accentStrong: "#0ea5e9",
  },
  newyear: {
    id: "newyear",
    name: "New Year",
    greeting: "Happy New Year",
    tagline: "Fresh starts and bright sparks",
    bg: "./assets/holiday-newyear.svg",
    accent: "#f59e0b",
    accentStrong: "#f97316",
  },
  salah: {
    id: "salah",
    name: "Salah",
    greeting: "Happy Salah",
    tagline: "Peace, blessings, and unity",
    bg: "./assets/holiday-salah.svg",
    accent: "#86efac",
    accentStrong: "#22c55e",
  },
  easter: {
    id: "easter",
    name: "Easter",
    greeting: "Happy Easter",
    tagline: "Joyful pastel celebrations",
    bg: "./assets/holiday-easter.svg",
    accent: "#f9a8d4",
    accentStrong: "#c084fc",
  },
  christmas: {
    id: "christmas",
    name: "Christmas",
    greeting: "Merry Christmas",
    tagline: "Warm wishes and cozy lights",
    bg: "./assets/holiday-christmas.svg",
    accent: "#f87171",
    accentStrong: "#ef4444",
  },
  independence: {
    id: "independence",
    name: "Nigeria Independence Day",
    greeting: "Happy Independence Day",
    tagline: "Proudly green and white",
    bg: "./assets/holiday-independence.svg",
    accent: "#22c55e",
    accentStrong: "#16a34a",
  },
};

// Centralized storage keys for demo state.
const STORAGE_KEYS = {
  holiday: "demoHoliday",
  user: "demoUser",
  cookie: "demoCookieConsent",
};

const VALID_USER = {
  email: "user@example.com",
  password: "1234",
};

const state = {
  currentHoliday: "normal",
  fadeTimeout: null,
};

const elements = {
  holidayTitle: document.querySelector("#holidayTitle"),
  holidayTag: document.querySelector("#holidayTag"),
  holidaySubtitle: document.querySelector("#holidaySubtitle"),
  holidayButtons: document.querySelectorAll("[data-holiday-btn]"),
  leftPanel: document.querySelector(".left-panel"),
  bgCurrent: document.querySelector(".bg-layer.current"),
  bgNext: document.querySelector(".bg-layer.next"),
  loginForm: document.querySelector("#loginForm"),
  emailInput: document.querySelector("#email"),
  passwordInput: document.querySelector("#password"),
  loginError: document.querySelector("#loginError"),
  cookieBanner: document.querySelector("#cookieBanner"),
  cookieAccept: document.querySelector("#cookieAccept"),
  dashboardGreeting: document.querySelector("#dashboardGreeting"),
  logoutButton: document.querySelector("#logoutButton"),
};

const page = document.body?.dataset?.page || "";

// Date-based demo holiday detection.
const getHolidayForDate = (date) => {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (month === 1 && day === 1) return "newyear";
  if (month === 12 && day === 25) return "christmas";
  if (month === 10 && day === 1) return "independence";
  if (month === 4 && day === 1) return "easter";
  if (month === 6 && day === 15) return "salah";

  return null;
};

const setAccent = (holiday) => {
  document.documentElement.style.setProperty("--accent", holiday.accent);
  document.documentElement.style.setProperty("--accent-strong", holiday.accentStrong);
};

// Lightweight crossfade between background layers.
const crossfadeBackground = (imageUrl) => {
  if (!elements.leftPanel || !elements.bgCurrent || !elements.bgNext) return;

  // Fallback for browsers that ignore the layers for any reason.
  elements.leftPanel.style.backgroundImage = `url(${imageUrl})`;
  elements.bgNext.style.backgroundImage = `url(${imageUrl})`;
  elements.leftPanel.classList.add("is-fading");

  if (state.fadeTimeout) {
    clearTimeout(state.fadeTimeout);
  }

  state.fadeTimeout = setTimeout(() => {
    elements.bgCurrent.style.backgroundImage = `url(${imageUrl})`;
    elements.leftPanel.classList.remove("is-fading");
    elements.bgNext.style.backgroundImage = "";
  }, 620);
};

const updateHolidayUI = (holidayId, { persist = true, animate = true } = {}) => {
  const holiday = HOLIDAYS[holidayId] || HOLIDAYS.normal;
  state.currentHoliday = holiday.id;

  setAccent(holiday);

  if (elements.holidayTitle) {
    elements.holidayTitle.textContent = holiday.greeting;
  }

  if (elements.holidayTag) {
    elements.holidayTag.textContent = holiday.name;
  }

  if (elements.holidaySubtitle) {
    elements.holidaySubtitle.textContent = holiday.tagline;
  }

  if (elements.bgCurrent && !elements.bgCurrent.style.backgroundImage) {
    elements.bgCurrent.style.backgroundImage = `url(${holiday.bg})`;
  } else if (animate) {
    crossfadeBackground(holiday.bg);
  } else if (elements.bgCurrent) {
    elements.bgCurrent.style.backgroundImage = `url(${holiday.bg})`;
  }

  if (elements.holidayButtons.length) {
    elements.holidayButtons.forEach((button) => {
      const isActive = button.dataset.holidayBtn === holiday.id;
      button.classList.toggle("active", isActive);
    });
  }

  if (persist) {
    localStorage.setItem(STORAGE_KEYS.holiday, holiday.id);
  }
};

const applyInitialHoliday = () => {
  const todayHoliday = getHolidayForDate(new Date());
  const storedHoliday = localStorage.getItem(STORAGE_KEYS.holiday);
  const holidayId = todayHoliday || storedHoliday || "normal";
  updateHolidayUI(holidayId, { persist: true, animate: false });
};

const handleHolidayButtons = () => {
  if (!elements.holidayButtons.length) return;

  elements.holidayButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const holidayId = button.dataset.holidayBtn;
      updateHolidayUI(holidayId, { persist: true, animate: true });
    });
  });
};

const showError = (message) => {
  if (!elements.loginError) return;
  elements.loginError.textContent = message;
  elements.loginError.classList.add("show");
  window.setTimeout(() => {
    elements.loginError.classList.remove("show");
  }, 2400);
};

const handleLogin = () => {
  if (!elements.loginForm) return;

  elements.loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = elements.emailInput?.value.trim();
    const password = elements.passwordInput?.value.trim();

    if (email === VALID_USER.email && password === VALID_USER.password) {
      localStorage.setItem(
        STORAGE_KEYS.user,
        JSON.stringify({
          email,
          loginAt: new Date().toISOString(),
        })
      );
      window.location.href = "dashboard.html";
      return;
    }

    showError("Invalid credentials. Use user@example.com / 1234.");
  });
};

const handleDashboard = () => {
  if (page !== "dashboard") return;

  const user = localStorage.getItem(STORAGE_KEYS.user);
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const holidayId = localStorage.getItem(STORAGE_KEYS.holiday) || "normal";
  const holiday = HOLIDAYS[holidayId] || HOLIDAYS.normal;

  if (elements.dashboardGreeting) {
    elements.dashboardGreeting.textContent =
      holidayId === "normal"
        ? "Welcome Back"
        : `${holiday.greeting} 🎉`;
  }

  if (elements.logoutButton) {
    elements.logoutButton.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.user);
      window.location.href = "index.html";
    });
  }
};

const handleCookieBanner = () => {
  if (!elements.cookieBanner || !elements.cookieAccept) return;

  const consent = localStorage.getItem(STORAGE_KEYS.cookie);
  if (consent === "accepted") {
    elements.cookieBanner.classList.add("hidden");
    return;
  }

  elements.cookieAccept.addEventListener("click", () => {
    localStorage.setItem(STORAGE_KEYS.cookie, "accepted");
    elements.cookieBanner.classList.add("hidden");
  });
};

// Boot all behaviors once DOM is ready.
const init = () => {
  applyInitialHoliday();
  handleHolidayButtons();
  handleLogin();
  handleDashboard();
  handleCookieBanner();
};

document.addEventListener("DOMContentLoaded", init);
