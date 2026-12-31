const c = (n) => `rgb(var(--${n}) / <alpha-value>)`;
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: c("bg"), surface: c("surface"), ink: c("ink"), muted: c("muted"), line: c("line"), accent: c("accent"), "on-accent": c("on-accent") },
    fontFamily: { display: ["var(--font-display)","sans-serif"], sans: ["var(--font-body)","sans-serif"] },
    boxShadow: { glow: "0 0 40px -8px rgb(var(--accent) / 0.45)" }
  } }
};
