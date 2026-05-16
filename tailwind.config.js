/** @type {import('tailwindcss').Config} */
export const content = [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
];
export const theme = {
    extend: {
        colors: {
            primary: "#2563eb",
            secondary: "#9333ea",
        },
    },
};
export const plugins = [require("@tailwindcss/forms")];