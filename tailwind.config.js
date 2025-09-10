module.exports = {
content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
theme: {
extend: {
colors: {
primary: '#0B1A2B', // deep navy - replace with your palette
accent: '#C0A86B', // luxe gold
neutral: '#F7F7F8'
},
fontFamily: {
sans: ['Inter', 'ui-sans-serif', 'system-ui']
}
}
},
plugins: []
}