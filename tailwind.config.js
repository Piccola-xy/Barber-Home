/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#1B3A2D", // Deep Green
                accent: "#C8965A", // Gold/Amber
                background: "#FAF8F5", // Cream/Off-white
                card: "#FFFFFF", // White
            },
            fontFamily: {
                pl: ["PlayfairDisplay_400Regular"], // Serif
                pl_bold: ["PlayfairDisplay_700Bold"],
            },
        },
    },
    plugins: [],
}
