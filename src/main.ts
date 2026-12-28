import "./style.css";
import { FirebaseError } from "firebase/app";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
  type User
} from "firebase/auth";
import { auth, firebaseConfigured } from "./firebase";

type Mode = "signin" | "signup";
type Locale = "en" | "fa";

const $ = <T extends HTMLElement>(selector: string): T => {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error("Missing required UI element: " + selector);
  return element;
};

const root = document.documentElement;
const authView = $("#auth-view");
const sessionView = $("#session-view");
const nameField = $("#name-field");
const confirmField = $("#confirm-field");
const forgotButton = $("#forgot-button") as HTMLButtonElement;
const form = $("#auth-form") as HTMLFormElement;
const googleButton = $("#google-button") as HTMLButtonElement;
const submitButton = $("#submit-button") as HTMLButtonElement;
const submitLabel = $("#submit-label");
const statusMessage = $("#status-message");
const sessionMessage = $("#session-message");
const sessionTitle = $("#session-title");
const sessionDescription = $("#session-description");
const verificationPanel = $("#verification-panel");
const workspaceNote = $("#workspace-note");
const passwordInput = $("#password") as HTMLInputElement;
const confirmInput = $("#confirm-password") as HTMLInputElement;
const emailInput = $("#email") as HTMLInputElement;
const nameInput = $("#display-name") as HTMLInputElement;
const passwordToggle = $("#password-toggle") as HTMLButtonElement;
const configNotice = $("#config-notice");
const resendButton = $("#resend-button") as HTMLButtonElement;
const refreshButton = $("#refresh-button") as HTMLButtonElement;
const signoutButton = $("#signout-button") as HTMLButtonElement;
const localeStrings: Record<Locale, Record<string, string>> = {
  en: {
    kicker: "A NEW DIMENSION OF DESIGN",
    brandTitleOne: "Think beyond",
    brandTitleTwo: "the ordinary.",
    brandDescription: "A more considered way to turn ideas into precise, editable three-dimensional forms.",
    brandFooter: "SHAPING WHAT COMES NEXT",
    authEyebrow: "YOUR CREATIVE WORKSPACE",
    signInTitle: "Welcome back.",
    signInDescription: "Sign in to continue to your POITX 3D workspace.",
    createTitle: "Create your account.",
    createDescription: "Set up your POITX 3D identity to get started.",
    signInTab: "Sign in",
    createTab: "Create account",
    configNotice: "Authentication is not connected yet. Add the Firebase web app settings to enable account access.",
    continueGoogle: "Continue with Google",
    orEmail: "OR CONTINUE WITH EMAIL",
    nameLabel: "Your name",
    namePlaceholder: "Alex Morgan",
    emailLabel: "Email address",
    passwordLabel: "Password",
    forgotPassword: "Forgot password?",
    passwordHint: "Use at least 8 characters.",
    confirmLabel: "Confirm password",
    signInButton: "Sign in",
    createButton: "Create account",
    authFootnote: "Your password is handled by Firebase Authentication and is never stored in POITX 3D.",
    accountStatus: "ACCOUNT STATUS",
    signedInTitle: "You're signed in.",
    signedInDescription: "Your POITX 3D identity is ready.",
    verifyTitle: "Verify your email address",
    verifyDescription: "We sent a verification link to your inbox. Confirm it before using protected workspace features.",
    resendVerification: "Resend verification email",
    refreshVerification: "I've verified my email",
    workspaceComing: "Your account is ready. The 3D workspace is the next product milestone.",
    signOut: "Sign out",
    footerSecurity: "SECURE ACCOUNT ACCESS",
    nameRequired: "Enter your name to continue.",
    emailRequired: "Enter a valid email address.",
    passwordRequired: "Your password must contain at least 8 characters.",
    passwordMismatch: "The passwords do not match.",
    accountCreated: "Account created. Check your inbox for the verification link.",
    verificationSent: "Verification email sent.",
    verificationResent: "A new verification email has been sent.",
    verificationStillPending: "Your email is not verified yet. Open the link in your inbox, then try again.",
    emailVerified: "Email verified. Your account is ready.",
    resetSent: "Password reset instructions have been sent to your email.",
    enterEmailFirst: "Enter your email address first.",
    signedOut: "You have been signed out.",
    unexpected: "Something went wrong. Please try again.",
    invalidCredential: "The email or password is incorrect.",
    emailInUse: "An account already uses this email. Sign in or reset your password.",
    weakPassword: "Choose a stronger password with at least 8 characters.",
    invalidEmail: "Enter a valid email address.",
    tooManyRequests: "Too many attempts. Wait a little before trying again.",
    networkError: "Network connection failed. Check your connection and retry.",
    popupBlocked: "The Google sign-in window was blocked. Allow pop-ups and retry.",
    popupClosed: "Google sign-in was closed before completion.",
    unauthorizedDomain: "This domain is not authorized in Firebase Authentication yet.",
    providerDisabled: "This sign-in method is not enabled in the Firebase project yet.",
    accountProviderConflict: "This email is already registered with another sign-in method. Use the original method.",
    operationNotAllowed: "This sign-in method is not enabled in Firebase Authentication.",
    userDisabled: "This account has been disabled.",
    resetFailed: "We could not send the reset email. Check the address and try again.",
    verificationFailed: "We could not send the verification email. Try again shortly.",
    showPassword: "Show password",
    hidePassword: "Hide password",
    configMissing: "Firebase is not configured. The page is ready, but account actions are disabled until the Firebase settings are added.",
    working: "Please wait…",
    popupFallback: "Opening Google sign-in…"
  },
  fa: {
    kicker: "بُعد تازه‌ای از طراحی",
    brandTitleOne: "فراتر از",
    brandTitleTwo: "معمول فکر کن.",
    brandDescription: "راهی دقیق‌تر برای تبدیل ایده‌ها به فرم‌های سه‌بعدی قابل ویرایش.",
    brandFooter: "شکل‌دادن به آینده",
    authEyebrow: "فضای طراحی شما",
    signInTitle: "خوش برگشتی.",
    signInDescription: "برای ورود به فضای کاری POITX 3D وارد حساب خود شو.",
    createTitle: "حساب کاربری بساز.",
    createDescription: "برای شروع، هویت کاربری POITX 3D خودت را ایجاد کن.",
    signInTab: "ورود",
    createTab: "ثبت‌نام",
    configNotice: "احراز هویت هنوز متصل نشده است. برای فعال‌سازی حساب‌ها، تنظیمات وب Firebase باید اضافه شود.",
    continueGoogle: "ادامه با حساب Google",
    orEmail: "یا ادامه با ایمیل",
    nameLabel: "نام شما",
    namePlaceholder: "نام و نام خانوادگی",
    emailLabel: "نشانی ایمیل",
    passwordLabel: "گذرواژه",
    forgotPassword: "گذرواژه را فراموش کرده‌اید؟",
    passwordHint: "حداقل 8 نویسه وارد کن.",
    confirmLabel: "تکرار گذرواژه",
    signInButton: "ورود به حساب",
    createButton: "ایجاد حساب",
    authFootnote: "گذرواژه توسط Firebase Authentication مدیریت می‌شود و در POITX 3D ذخیره نمی‌شود.",
    accountStatus: "وضعیت حساب",
    signedInTitle: "وارد حساب شدی.",
    signedInDescription: "هویت کاربری POITX 3D آماده است.",
    verifyTitle: "ایمیل خود را تأیید کن",
    verifyDescription: "پیوند تأیید به صندوق ورودی ایمیلت ارسال شده است. پیش از استفاده از بخش‌های محافظت‌شده، آن را تأیید کن.",
    resendVerification: "ارسال دوباره ایمیل تأیید",
    refreshVerification: "ایمیلم را تأیید کرده‌ام",
    workspaceComing: "حساب کاربری آماده است. ساخت فضای کاری سه‌بعدی، مرحله بعدی محصول است.",
    signOut: "خروج از حساب",
    footerSecurity: "ورود امن به حساب",
    nameRequired: "برای ادامه نامت را وارد کن.",
    emailRequired: "یک نشانی ایمیل معتبر وارد کن.",
    passwordRequired: "گذرواژه باید حداقل 8 نویسه داشته باشد.",
    passwordMismatch: "گذرواژه‌ها با هم مطابقت ندارند.",
    accountCreated: "حساب ساخته شد. پیوند تأیید را در ایمیلت بررسی کن.",
    verificationSent: "ایمیل تأیید ارسال شد.",
    verificationResent: "ایمیل تأیید دوباره ارسال شد.",
    verificationStillPending: "ایمیل هنوز تأیید نشده است. پیوند داخل صندوق ورودی را باز کن و دوباره بررسی کن.",
    emailVerified: "ایمیل تأیید شد. حساب آماده است.",
    resetSent: "راهنمای بازنشانی گذرواژه به ایمیلت ارسال شد.",
    enterEmailFirst: "ابتدا نشانی ایمیل را وارد کن.",
    signedOut: "از حساب خارج شدی.",
    unexpected: "خطایی رخ داد. دوباره تلاش کن.",
    invalidCredential: "ایمیل یا گذرواژه نادرست است.",
    emailInUse: "برای این ایمیل حسابی وجود دارد. وارد شو یا گذرواژه را بازیابی کن.",
    weakPassword: "گذرواژه‌ای قوی‌تر با حداقل 8 نویسه انتخاب کن.",
    invalidEmail: "نشانی ایمیل معتبر وارد کن.",
    tooManyRequests: "تلاش‌ها بیش از حد شده است. کمی بعد دوباره امتحان کن.",
    networkError: "اتصال شبکه برقرار نشد. اینترنت را بررسی و دوباره تلاش کن.",
    popupBlocked: "پنجره ورود Google مسدود شد. اجازه بازشدن پنجره‌ها را بده و دوباره تلاش کن.",
    popupClosed: "فرایند ورود Google پیش از تکمیل بسته شد.",
    unauthorizedDomain: "این دامنه هنوز در Firebase Authentication مجاز نشده است.",
    providerDisabled: "این روش ورود هنوز در پروژه Firebase فعال نشده است.",
    accountProviderConflict: "این ایمیل با روش ورود دیگری ثبت شده است. از همان روش قبلی استفاده کن.",
    operationNotAllowed: "این روش ورود در Firebase Authentication فعال نیست.",
    userDisabled: "این حساب غیرفعال شده است.",
    resetFailed: "ارسال ایمیل بازیابی انجام نشد. نشانی را بررسی و دوباره تلاش کن.",
    verificationFailed: "ارسال ایمیل تأیید انجام نشد. کمی بعد دوباره تلاش کن.",
    showPassword: "نمایش گذرواژه",
    hidePassword: "پنهان‌کردن گذرواژه",
    configMissing: "Firebase هنوز پیکربندی نشده است. ظاهر صفحه آماده است، اما تا افزودن تنظیمات Firebase عملیات حساب غیرفعال می‌ماند.",
    working: "لطفاً صبر کن…",
    popupFallback: "در حال بازکردن ورود Google…"
  }
};

let mode: Mode = "signup";
let locale: Locale = navigator.language.toLowerCase().startsWith("fa") ? "fa" : "en";
let currentUser: User | null = null;
let busy = false;

function t(key: string): string {
  return localeStrings[locale][key] ?? localeStrings.en[key] ?? key;
}

function applyLocale(nextLocale: Locale): void {
  locale = nextLocale;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n ?? "";
    element.textContent = t(key);
  });
  document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder ?? "";
    element.placeholder = t(key);
  });
  $("#language-toggle").textContent = locale === "fa" ? "EN" : "فا";
  $("#language-toggle").setAttribute("aria-label", locale === "fa" ? "Switch to English" : "تغییر زبان به فارسی");
  passwordToggle.setAttribute("aria-label", passwordInput.type === "password" ? t("showPassword") : t("hidePassword"));
  renderMode();
  if (currentUser) showSessionView(currentUser);
}

function setTheme(theme: "light" | "dark"): void {
  root.dataset.theme = theme;
  try { localStorage.setItem("poitx-theme", theme); } catch { /* Storage can be unavailable in private contexts. */ }
  $("#theme-toggle").setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  $("meta[name='theme-color']").setAttribute("content", theme === "light" ? "#f6f8f8" : "#101719");
}

function renderMode(): void {
  const signup = mode === "signup";
  $("#mode-signin").classList.toggle("is-active", !signup);
  $("#mode-signup").classList.toggle("is-active", signup);
  $("#mode-signin").setAttribute("aria-selected", String(!signup));
  $("#mode-signup").setAttribute("aria-selected", String(signup));
  nameField.hidden = !signup;
  confirmField.hidden = !signup;
  forgotButton.hidden = signup;
  nameInput.required = signup;
  confirmInput.required = signup;
  passwordInput.autocomplete = signup ? "new-password" : "current-password";
  $("#form-title").textContent = t(signup ? "createTitle" : "signInTitle");
  $("#form-description").textContent = t(signup ? "createDescription" : "signInDescription");
  submitLabel.textContent = t(signup ? "createButton" : "signInButton");
  $("#password-hint").textContent = t("passwordHint");
  clearStatus();
}

function clearStatus(): void {
  statusMessage.textContent = "";
  statusMessage.className = "status-message";
}

function setStatus(message: string, kind: "success" | "error" | "info" = "info"): void {
  statusMessage.textContent = message;
  statusMessage.className = "status-message is-" + kind;
}

function setSessionStatus(message: string, kind: "success" | "error" | "info" = "info"): void {
  sessionMessage.textContent = message;
  sessionMessage.className = "status-message is-" + kind;
}

function errorText(error: unknown): string {
  const code = error instanceof FirebaseError ? error.code : "";
  const map: Record<string, string> = {
    "auth/invalid-email": "invalidEmail",
    "auth/invalid-credential": "invalidCredential",
    "auth/wrong-password": "invalidCredential",
    "auth/user-not-found": "invalidCredential",
    "auth/email-already-in-use": "emailInUse",
    "auth/weak-password": "weakPassword",
    "auth/too-many-requests": "tooManyRequests",
    "auth/network-request-failed": "networkError",
    "auth/popup-blocked": "popupBlocked",
    "auth/popup-closed-by-user": "popupClosed",
    "auth/unauthorized-domain": "unauthorizedDomain",
    "auth/operation-not-allowed": "operationNotAllowed",
    "auth/account-exists-with-different-credential": "accountProviderConflict",
    "auth/user-disabled": "userDisabled"
  };
  if (code === "auth/invalid-action-code" || code === "auth/expired-action-code") return t("verificationFailed");
  if (code === "auth/missing-email" || code === "auth/missing-password") return t("emailRequired");
  return map[code] ? t(map[code]) : t("unexpected");
}

function setBusy(next: boolean): void {
  busy = next;
  const disabled = next || !firebaseConfigured;
  googleButton.disabled = disabled;
  submitButton.disabled = disabled;
  forgotButton.disabled = next || !firebaseConfigured;
  $("#mode-signin").toggleAttribute("disabled", next);
  $("#mode-signup").toggleAttribute("disabled", next);
  submitButton.classList.toggle("is-loading", next);
  googleButton.classList.toggle("is-loading", next);
  submitLabel.textContent = next ? t("working") : t(mode === "signup" ? "createButton" : "signInButton");
}

function showAuthView(): void {
  currentUser = null;
  authView.hidden = false;
  sessionView.hidden = true;
}

function showSessionView(user: User): void {
  currentUser = user;
  authView.hidden = true;
  sessionView.hidden = false;
  $("#account-name").textContent = user.displayName || (locale === "fa" ? "عضو POITX" : "POITX Member");
  $("#account-email").textContent = user.email || "";
  $("#account-avatar").textContent = (user.displayName || user.email || "P").trim().charAt(0).toUpperCase();
  const verified = user.emailVerified;
  verificationPanel.hidden = verified;
  workspaceNote.hidden = !verified;
  sessionTitle.textContent = t(verified ? "signedInTitle" : "verifyTitle");
  sessionDescription.textContent = t(verified ? "signedInDescription" : "verifyDescription");
  sessionMessage.textContent = "";
  sessionMessage.className = "status-message";
}

async function submitAuth(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  if (busy) return;
  if (!firebaseConfigured || !auth) {
    setStatus(t("configMissing"), "error");
    return;
  }

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const name = nameInput.value.trim();

  if (!email || !emailInput.validity.valid) {
    setStatus(t("emailRequired"), "error");
    emailInput.focus();
    return;
  }
  if (password.length < 8) {
    setStatus(t("passwordRequired"), "error");
    passwordInput.focus();
    return;
  }
  if (mode === "signup" && !name) {
    setStatus(t("nameRequired"), "error");
    nameInput.focus();
    return;
  }
  if (mode === "signup" && password !== confirmInput.value) {
    setStatus(t("passwordMismatch"), "error");
    confirmInput.focus();
    return;
  }

  setBusy(true);
  try {
    if (mode === "signup") {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      if (name) await updateProfile(credential.user, { displayName: name });
      showSessionView(credential.user);
      try {
        await sendEmailVerification(credential.user);
        setSessionStatus(t("accountCreated"), "success");
      } catch (verificationError) {
        setSessionStatus(errorText(verificationError), "error");
      }
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
  } catch (error) {
    setStatus(errorText(error), "error");
  } finally {
    setBusy(false);
  }
}

async function googleSignIn(): Promise<void> {
  if (!auth || !firebaseConfigured || busy) {
    setStatus(t("configMissing"), "error");
    return;
  }
  setBusy(true);
  clearStatus();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    const code = error instanceof FirebaseError ? error.code : "";
    if (code === "auth/popup-blocked") {
      setStatus(t("popupFallback"), "info");
      try {
        await signInWithRedirect(auth, provider);
        return;
      } catch (redirectError) {
        setStatus(errorText(redirectError), "error");
      }
    } else if (code !== "auth/popup-closed-by-user") {
      setStatus(errorText(error), "error");
    }
  } finally {
    setBusy(false);
  }
}

async function resetPassword(): Promise<void> {
  if (!auth || busy) {
    setStatus(t("configMissing"), "error");
    return;
  }
  const email = emailInput.value.trim();
  if (!email || !emailInput.validity.valid) {
    setStatus(t("enterEmailFirst"), "error");
    emailInput.focus();
    return;
  }
  setBusy(true);
  try {
    await sendPasswordResetEmail(auth, email);
    setStatus(t("resetSent"), "success");
  } catch {
    setStatus(t("resetFailed"), "error");
  } finally {
    setBusy(false);
  }
}

async function resendVerification(): Promise<void> {
  const user = auth?.currentUser;
  if (!user || busy) return;
  setBusy(true);
  try {
    await sendEmailVerification(user);
    setSessionStatus(t("verificationResent"), "success");
  } catch (error) {
    setSessionStatus(errorText(error), "error");
  } finally {
    setBusy(false);
  }
}

async function refreshVerification(): Promise<void> {
  const user = auth?.currentUser;
  if (!user || busy) return;
  setBusy(true);
  try {
    await reload(user);
    const freshUser = auth?.currentUser;
    if (freshUser?.emailVerified) {
      showSessionView(freshUser);
      setSessionStatus(t("emailVerified"), "success");
    } else {
      setSessionStatus(t("verificationStillPending"), "info");
    }
  } catch (error) {
    setSessionStatus(errorText(error), "error");
  } finally {
    setBusy(false);
  }
}

async function boot(): Promise<void> {
  $("#year").textContent = String(new Date().getFullYear());
  applyLocale(locale);

  try {
    const savedTheme = localStorage.getItem("poitx-theme");
    setTheme(savedTheme === "dark" ? "dark" : "light");
  } catch {
    setTheme("light");
  }

  if (!firebaseConfigured || !auth) {
    configNotice.hidden = false;
    googleButton.disabled = true;
    submitButton.disabled = true;
    forgotButton.disabled = true;
    showAuthView();
    setStatus(t("configMissing"), "info");
    return;
  }

  try {
    await setPersistence(auth, browserLocalPersistence);
    await getRedirectResult(auth);
  } catch (error) {
    setStatus(errorText(error), "error");
  }

  onAuthStateChanged(auth, (user) => {
    if (user) showSessionView(user);
    else showAuthView();
  });
}

$("#mode-signin").addEventListener("click", () => { mode = "signin"; renderMode(); });
$("#mode-signup").addEventListener("click", () => { mode = "signup"; renderMode(); });
form.addEventListener("submit", (event) => { void submitAuth(event); });
googleButton.addEventListener("click", () => { void googleSignIn(); });
forgotButton.addEventListener("click", () => { void resetPassword(); });
resendButton.addEventListener("click", () => { void resendVerification(); });
refreshButton.addEventListener("click", () => { void refreshVerification(); });
signoutButton.addEventListener("click", async () => {
  if (!auth) return;
  try { await signOut(auth); }
  catch (error) { setSessionStatus(errorText(error), "error"); }
});

passwordToggle.addEventListener("click", () => {
  const showing = passwordInput.type === "password";
  passwordInput.type = showing ? "text" : "password";
  passwordToggle.setAttribute("aria-pressed", String(showing));
  passwordToggle.setAttribute("aria-label", t(showing ? "hidePassword" : "showPassword"));
});

$("#language-toggle").addEventListener("click", () => {
  applyLocale(locale === "en" ? "fa" : "en");
});
$("#theme-toggle").addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

void boot();