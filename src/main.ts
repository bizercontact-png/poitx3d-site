import "./style.css";
import { type User } from "@supabase/supabase-js";
import { supabase, supabaseConfigured } from "./supabase";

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
    kicker: "POITX / GENERATIVE DESIGN",
    brandTitleOne: "Ideas have",
    brandTitleTwo: "dimensions.",
    brandDescription: "A prompt-led 3D design environment in development — built to translate structured intent into editable geometry.",
    brandFooter: "FROM LANGUAGE TO GEOMETRY",
    authEyebrow: "YOUR CREATIVE WORKSPACE",
    signInTitle: "Welcome back.",
    signInDescription: "Sign in to continue to your POITX 3D workspace.",
    createTitle: "Create your account.",
    createDescription: "Set up your POITX 3D identity to get started.",
    recoveryTitle: "Choose a new password.",
    recoveryDescription: "Enter and confirm your new password to secure your account.",
    signInTab: "Sign in",
    createTab: "Create account",
    configNotice: "Authentication is not connected yet. Check the Supabase project settings.",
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
    updatePasswordButton: "Update password",
    authFootnote: "Your password is handled securely by Supabase Authentication and is never stored in POITX 3D.",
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
    accountCreated: "Your account request was accepted. Check your inbox for the verification link.",
    verificationResent: "A new verification email has been requested.",
    verificationStillPending: "Your email is not verified yet. Open the link in your inbox, then try again.",
    emailVerified: "Email verified. Your account is ready.",
    passwordUpdated: "Your password has been updated. You can now sign in with it.",
    resetSent: "Password reset instructions have been requested. Check your email.",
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
    unauthorizedDomain: "This redirect URL is not allowed in Supabase Auth yet.",
    providerDisabled: "Google sign-in is not configured in the Supabase project yet.",
    userDisabled: "This account has been disabled.",
    resetFailed: "We could not send the reset email. Check the address and try again.",
    verificationFailed: "We could not send the verification email. Try again shortly.",
    showPassword: "Show password",
    hidePassword: "Hide password",
    configMissing: "Supabase is not configured. Account actions are disabled until its public project settings are added.",
    working: "Please wait…",
    popupFallback: "Opening Google sign-in…"
  },
  fa: {
    kicker: "POITX / طراحی مولد",
    brandTitleOne: "ایده‌ها",
    brandTitleTwo: "بُعد دارند.",
    brandDescription: "محیطی برای طراحی سه‌بعدی مبتنی بر پرامپت که با هدف تبدیل خواسته‌های ساختارمند به هندسه‌ای قابل ویرایش در حال توسعه است.",
    brandFooter: "از زبان تا هندسه",
    authEyebrow: "فضای طراحی شما",
    signInTitle: "خوش برگشتی.",
    signInDescription: "برای ورود به فضای کاری POITX 3D وارد حساب خود شو.",
    createTitle: "حساب کاربری بساز.",
    createDescription: "برای شروع، هویت کاربری POITX 3D خودت را ایجاد کن.",
    recoveryTitle: "گذرواژه جدید انتخاب کن.",
    recoveryDescription: "گذرواژه جدید را وارد و تأیید کن تا حسابت امن بماند.",
    signInTab: "ورود",
    createTab: "ثبت‌نام",
    configNotice: "احراز هویت هنوز پیکربندی نشده است. تنظیمات پروژه Supabase را بررسی کن.",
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
    updatePasswordButton: "به‌روزرسانی گذرواژه",
    authFootnote: "گذرواژه به‌صورت امن توسط Supabase Authentication مدیریت می‌شود و در POITX 3D ذخیره نمی‌شود.",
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
    accountCreated: "درخواست ساخت حساب پذیرفته شد. پیوند تأیید را در ایمیلت بررسی کن.",
    verificationResent: "درخواست ارسال دوباره ایمیل تأیید ثبت شد.",
    verificationStillPending: "ایمیل هنوز تأیید نشده است. پیوند داخل صندوق ورودی را باز کن و دوباره بررسی کن.",
    emailVerified: "ایمیل تأیید شد. حساب آماده است.",
    passwordUpdated: "گذرواژه به‌روزرسانی شد. اکنون می‌توانی با آن وارد شوی.",
    resetSent: "درخواست بازیابی گذرواژه ارسال شد. ایمیلت را بررسی کن.",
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
    unauthorizedDomain: "نشانی بازگشت هنوز در تنظیمات Supabase Auth مجاز نشده است.",
    providerDisabled: "ورود با Google هنوز در پروژه Supabase پیکربندی نشده است.",
    userDisabled: "این حساب غیرفعال شده است.",
    resetFailed: "ارسال ایمیل بازیابی انجام نشد. نشانی را بررسی و دوباره تلاش کن.",
    verificationFailed: "ارسال ایمیل تأیید انجام نشد. کمی بعد دوباره تلاش کن.",
    showPassword: "نمایش گذرواژه",
    hidePassword: "پنهان‌کردن گذرواژه",
    configMissing: "Supabase پیکربندی نشده است. تا افزودن تنظیمات عمومی پروژه، عملیات حساب غیرفعال می‌ماند.",
    working: "لطفاً صبر کن…",
    popupFallback: "در حال بازکردن ورود Google…"
  }
};

let mode: Mode = "signup";
let locale: Locale = navigator.language.toLowerCase().startsWith("fa") ? "fa" : "en";
let currentUser: User | null = null;
let busy = false;
let recoveryMode = new URLSearchParams(window.location.search).has("reset");

function t(key: string): string {
  return localeStrings[locale][key] ?? localeStrings.en[key] ?? key;
}

function authRedirect(reset = false): string {
  const url = new URL("./auth.html", window.location.href);
  if (reset) url.searchParams.set("reset", "1");
  return url.toString();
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
  $("#language-toggle").setAttribute("aria-label", locale === "fa" ? "Switch to English" : "تغییر زبان به انگلیسی");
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
  const signup = mode === "signup" && !recoveryMode;
  $("#mode-signin").classList.toggle("is-active", !signup && !recoveryMode);
  $("#mode-signup").classList.toggle("is-active", signup);
  $("#mode-signin").setAttribute("aria-selected", String(!signup && !recoveryMode));
  $("#mode-signup").setAttribute("aria-selected", String(signup));
  nameField.hidden = !signup;
  confirmField.hidden = !signup && !recoveryMode;
  forgotButton.hidden = signup || recoveryMode;
  nameInput.required = signup;
  confirmInput.required = signup || recoveryMode;
  passwordInput.autocomplete = signup || recoveryMode ? "new-password" : "current-password";
  $("#form-title").textContent = t(recoveryMode ? "recoveryTitle" : signup ? "createTitle" : "signInTitle");
  $("#form-description").textContent = t(recoveryMode ? "recoveryDescription" : signup ? "createDescription" : "signInDescription");
  submitLabel.textContent = t(recoveryMode ? "updatePasswordButton" : signup ? "createButton" : "signInButton");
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
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  if (message.includes("already registered") || message.includes("already exists")) return t("emailInUse");
  if (message.includes("invalid login credentials") || message.includes("invalid credentials")) return t("invalidCredential");
  if (message.includes("password") && (message.includes("length") || message.includes("at least") || message.includes("weak"))) return t("weakPassword");
  if (message.includes("email") && message.includes("invalid")) return t("invalidEmail");
  if (message.includes("email not confirmed") || message.includes("not confirmed")) return t("verificationStillPending");
  if (message.includes("rate limit") || message.includes("too many")) return t("tooManyRequests");
  if (message.includes("provider is not enabled") || message.includes("unsupported provider")) return t("providerDisabled");
  if (message.includes("redirect") && (message.includes("not allowed") || message.includes("allow"))) return t("unauthorizedDomain");
  if (message.includes("network") || message.includes("fetch")) return t("networkError");
  if (message.includes("email")) return t("verificationFailed");
  return t("unexpected");
}

function setBusy(next: boolean): void {
  busy = next;
  const disabled = next || !supabaseConfigured;
  googleButton.disabled = disabled;
  submitButton.disabled = disabled;
  forgotButton.disabled = next || !supabaseConfigured;
  ($("#mode-signin") as HTMLButtonElement).disabled = next;
  ($("#mode-signup") as HTMLButtonElement).disabled = next;
  resendButton.disabled = next;
  refreshButton.disabled = next;
  signoutButton.disabled = next;
  submitButton.classList.toggle("is-loading", next);
  googleButton.classList.toggle("is-loading", next);
  submitLabel.textContent = next ? t("working") : t(recoveryMode ? "updatePasswordButton" : mode === "signup" ? "createButton" : "signInButton");
}

function showAuthView(): void {
  currentUser = null;
  authView.hidden = false;
  sessionView.hidden = true;
}

function isEmailVerified(user: User): boolean {
  const profile = user as User & { email_confirmed_at?: string | null; confirmed_at?: string | null };
  return Boolean(profile.email_confirmed_at || profile.confirmed_at);
}

function displayName(user: User): string {
  const metadata = user.user_metadata as Record<string, unknown> | undefined;
  const candidate = metadata?.display_name ?? metadata?.full_name ?? metadata?.name;
  return typeof candidate === "string" && candidate.trim() ? candidate.trim() : (user.email ?? "POITX Member");
}

function showSessionView(user: User): void {
  currentUser = user;
  authView.hidden = true;
  sessionView.hidden = false;
  $("#account-name").textContent = displayName(user);
  $("#account-email").textContent = user.email ?? "";
  $("#account-avatar").textContent = displayName(user).trim().charAt(0).toUpperCase() || "P";
  const verified = isEmailVerified(user);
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
  if (!supabaseConfigured) {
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
  if ((mode === "signup" || recoveryMode) && password !== confirmInput.value) {
    setStatus(t("passwordMismatch"), "error");
    confirmInput.focus();
    return;
  }
  if (mode === "signup" && !name) {
    setStatus(t("nameRequired"), "error");
    nameInput.focus();
    return;
  }

  setBusy(true);
  try {
    if (recoveryMode) {
      const { data, error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      recoveryMode = false;
      mode = "signin";
      passwordInput.value = "";
      confirmInput.value = "";
      renderMode();
      showAuthView();
      setStatus(t("passwordUpdated"), "success");
      if (data.user) currentUser = data.user;
    } else if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: name, full_name: name },
          emailRedirectTo: authRedirect()
        }
      });
      if (error) throw error;
      if (data.user) {
        showSessionView(data.user);
        setSessionStatus(t("accountCreated"), "success");
      } else {
        setStatus(t("unexpected"), "error");
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) showSessionView(data.user);
    }
  } catch (error) {
    setStatus(errorText(error), "error");
  } finally {
    setBusy(false);
  }
}

async function googleSignIn(): Promise<void> {
  if (!supabaseConfigured || busy) {
    setStatus(t("configMissing"), "error");
    return;
  }
  setBusy(true);
  clearStatus();
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: authRedirect() }
    });
    if (error) throw error;
  } catch (error) {
    setStatus(errorText(error), "error");
    setBusy(false);
  }
}

async function resetPassword(): Promise<void> {
  if (!supabaseConfigured || busy) {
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
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: authRedirect(true) });
    if (error) throw error;
    setStatus(t("resetSent"), "success");
  } catch (error) {
    setStatus(errorText(error), "error");
  } finally {
    setBusy(false);
  }
}

async function resendVerification(): Promise<void> {
  const email = currentUser?.email;
  if (!email || busy) return;
  setBusy(true);
  try {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: authRedirect() }
    });
    if (error) throw error;
    setSessionStatus(t("verificationResent"), "success");
  } catch (error) {
    setSessionStatus(errorText(error), "error");
  } finally {
    setBusy(false);
  }
}

async function refreshVerification(): Promise<void> {
  if (busy) return;
  setBusy(true);
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    if (data.user) {
      showSessionView(data.user);
      setSessionStatus(isEmailVerified(data.user) ? t("emailVerified") : t("verificationStillPending"), isEmailVerified(data.user) ? "success" : "info");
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
    setTheme(savedTheme === "light" ? "light" : "dark");
  } catch {
    setTheme("dark");
  }

  if (!supabaseConfigured) {
    configNotice.hidden = false;
    googleButton.disabled = true;
    submitButton.disabled = true;
    forgotButton.disabled = true;
    showAuthView();
    setStatus(t("configMissing"), "error");
    return;
  }

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      recoveryMode = true;
      mode = "signin";
      showAuthView();
      renderMode();
      return;
    }
    if (recoveryMode) {
      showAuthView();
      renderMode();
      return;
    }
    if (session?.user) showSessionView(session.user);
    else showAuthView();
  });

  const { data, error } = await supabase.auth.getSession();
  if (error) setStatus(error.message, "error");
  if (recoveryMode) {
    showAuthView();
    renderMode();
  } else if (data.session?.user) {
    showSessionView(data.session.user);
  } else {
    showAuthView();
  }
}

$("#mode-signin").addEventListener("click", () => { if (!recoveryMode) { mode = "signin"; renderMode(); } });
$("#mode-signup").addEventListener("click", () => { if (!recoveryMode) { mode = "signup"; renderMode(); } });
form.addEventListener("submit", (event) => { void submitAuth(event); });
googleButton.addEventListener("click", () => { void googleSignIn(); });
forgotButton.addEventListener("click", () => { void resetPassword(); });
resendButton.addEventListener("click", () => { void resendVerification(); });
refreshButton.addEventListener("click", () => { void refreshVerification(); });
signoutButton.addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();
  if (error) setSessionStatus(error.message, "error");
  else setStatus(t("signedOut"), "success");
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