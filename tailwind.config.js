/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0A3D82',
          royal: '#0077D9',
          royalText: '#005BA8',
          accent: '#C2410C',
          accentHover: '#9A3412',
          accentLine: '#F97316',
          whatsapp: '#15803D',
          whatsappHover: '#166534',
          gold: '#FACC15',
          surface: '#F8FAFC',
          ink: '#0F172A',
          muted: '#475569',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
