/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#ffffff',       // Blanco Puro
                secondary: '#f9f9f9',     // Blanco Roto / Hueso
                accent: {
                    DEFAULT: '#e0e0e0',     // Plata / Gris Perla
                    gold: '#f3e5ab',        // Dorado Champán
                },
                text: {
                    DEFAULT: '#333333',     // Gris Antracita
                    light: '#666666',       // Gris Suave
                }
            },
            fontFamily: {
                heading: ['"Playfair Display"', 'serif'],
                body: ['"Montserrat"', 'sans-serif'],
            },
            spacing: {
                'section': '6rem',
            }
        },
    },
    plugins: [],
}
