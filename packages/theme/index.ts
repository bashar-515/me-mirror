declare global {
  interface Window {
    theme?: "dark" | "light";
  }
}

export default `(${() => {
  const applyTheme = () => {
    let theme = window.theme;

    try {
      theme = localStorage.theme;
    } catch {}

    document.documentElement.classList.toggle(
      "dark",
      theme === "dark" ||
        (theme !== "light" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches),
    );
  };

  applyTheme();

  document.addEventListener("astro:after-swap", applyTheme); // no-op outside Astro; only Astro's client router fires this event

  addEventListener("pageshow", (event) => event.persisted && applyTheme());
  addEventListener("storage", applyTheme);

  // Safari < 14 can't listen for system theme changes
  // it updates on reload instead
  try {
    matchMedia("(prefers-color-scheme: dark)").addEventListener(
      "change",
      applyTheme,
    );
  } catch {}
}})()`;
