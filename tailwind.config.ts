import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // DevOps-inspired terminal color palette
                terminal: {
                    bg: "#0a0e1a",
                    "bg-secondary": "#111827",
                    "bg-card": "#1a1f35",
                    border: "#2d3548",
                    green: "#00ff88",
                    "green-dark": "#00cc6a",
                    blue: "#00d9ff",
                    "blue-dark": "#00a8cc",
                    cyan: "#5fffd7",
                    purple: "#bd93f9",
                    yellow: "#ffb86c",
                    text: "#e6edf3",
                    "text-secondary": "#8b949e",
                    "text-muted": "#6e7781",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
                mono: ["var(--font-jetbrains-mono)", "monospace"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-terminal":
                    "linear-gradient(135deg, #0a0e1a 0%, #111827 50%, #1a1f35 100%)",
            },
            animation: {
                "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "fade-in": "fadeIn 0.6s ease-in-out",
                "slide-up": "slideUp 0.5s ease-out",
                "terminal-blink": "blink 1s step-end infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { transform: "translateY(20px)", opacity: "0" },
                    "100%": { transform: "translateY(0)", opacity: "1" },
                },
                blink: {
                    "0%, 50%": { opacity: "1" },
                    "50.01%, 100%": { opacity: "0" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
