import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
  document.cookie = `theme=${theme}; path=/; max-age=31536000; SameSite=Lax`;
}

export function ThemeToggleButton() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={isDark ? "Modo claro" : "Modo escuro"}
      className="group relative flex h-10 w-20 sm:h-11 sm:w-22 shrink-0 cursor-pointer items-center overflow-hidden rounded-full border border-[#7c4805]/40 p-1 shadow-inner transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #090d16 0%, #16213e 55%, #1e1b4b 100%)"
          : "linear-gradient(135deg, #38bdf8 0%, #7dd3fc 50%, #fde68a 100%)",
        boxShadow: isDark
          ? "inset 0 2px 8px rgba(0,0,0,0.7), 0 0 18px rgba(129,140,248,0.22)"
          : "inset 0 2px 6px rgba(14,116,144,0.25), 0 0 18px rgba(251,191,36,0.35)",
      }}
    >
      {/* Brilho atmosférico de horizonte */}
      <span
        className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-700"
        style={{
          background: isDark
            ? "radial-gradient(circle at 75% 85%, rgba(99,102,241,0.35), transparent 60%)"
            : "radial-gradient(circle at 25% 20%, rgba(254,243,199,0.85), transparent 58%)",
        }}
      />

      {/* Estrelas (aparecem no dark) */}
      <span
        className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
          isDark
            ? "translate-y-0 scale-100 opacity-100"
            : "-translate-y-3 scale-75 opacity-0"
        }`}
      >
        <span className="absolute left-3 top-2 h-1 w-1 rounded-full bg-white shadow-[0_0_6px_#fff] animate-pulse" />
        <span className="absolute left-7 top-5 h-0.5 w-0.5 rounded-full bg-indigo-100 shadow-[0_0_4px_#e0e7ff]" />
        <span className="absolute left-5 top-7 h-1 w-1 rounded-full bg-white/90 shadow-[0_0_5px_#fff] animate-pulse [animation-delay:300ms]" />
        <span className="absolute left-10 top-2.5 h-0.5 w-0.5 rounded-full bg-amber-100 shadow-[0_0_4px_#fef3c7]" />
        <span className="absolute left-9 top-6.5 h-[3px] w-[3px] rounded-full bg-indigo-200 animate-pulse [animation-delay:600ms]" />
      </span>

      {/* Nuvens (aparecem no light) */}
      <span
        className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-out ${
          isDark
            ? "translate-y-4 translate-x-2 opacity-0"
            : "translate-y-0 translate-x-0 opacity-100"
        }`}
      >
        <span className="absolute right-2.5 bottom-1.5 h-3 w-7 rounded-full bg-white/90 shadow-sm" />
        <span className="absolute right-4 bottom-2.5 h-3.5 w-3.5 rounded-full bg-white/95" />
        <span className="absolute right-6 bottom-1 h-2.5 w-5 rounded-full bg-white/75" />
      </span>

      {/* Astro principal: Lua crescente que gira e se abre em Sol */}
      <span
        className={`relative z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDark
            ? "translate-x-10 sm:translate-x-11 rotate-[360deg]"
            : "translate-x-0 rotate-0"
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className="h-full w-full overflow-visible drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]"
          aria-hidden="true"
        >
          <defs>
            <mask id="moon-sun-mask">
              <rect x="0" y="0" width="40" height="40" fill="white" />
              {/* Círculo que "morde" o disco para formar a lua crescente */}
              <circle
                cx={isDark ? 25 : 42}
                cy={isDark ? 14 : 6}
                r="11"
                fill="black"
                style={{
                  transition: "all 700ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              />
            </mask>
            <radialGradient id="sun-grad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </radialGradient>
            <radialGradient id="moon-grad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="65%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>
          </defs>

          {/* Raios do Sol (escalam e giram ao virar sol) */}
          <g
            className="origin-center"
            style={{
              transform: isDark
                ? "scale(0.15) rotate(-90deg)"
                : "scale(1) rotate(0deg)",
              opacity: isDark ? 0 : 1,
              transition: "all 650ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="20"
                y1="2"
                x2="20"
                y2="6.5"
                stroke="#fef08a"
                strokeWidth="2.4"
                strokeLinecap="round"
                transform={`rotate(${angle} 20 20)`}
              />
            ))}
          </g>

          {/* Corpo principal (Sol / Lua com máscara de eclipse) */}
          <circle
            cx="20"
            cy="20"
            r={isDark ? 12 : 10}
            fill={isDark ? "url(#moon-grad)" : "url(#sun-grad)"}
            mask="url(#moon-sun-mask)"
            style={{
              transition: "all 700ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          />

          {/* Crateras sutis da lua */}
          <g
            style={{
              opacity: isDark ? 0.55 : 0,
              transition: "opacity 400ms ease",
            }}
          >
            <circle cx="14.5" cy="23" r="2.1" fill="#64748b" />
            <circle cx="19" cy="27.5" r="1.4" fill="#64748b" />
            <circle cx="12.5" cy="17.5" r="1.2" fill="#94a3b8" />
          </g>
        </svg>
      </span>
    </button>
  );
}
