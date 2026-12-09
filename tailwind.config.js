/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0A3D82',
          royal: '#0077D9',
          accent: '#F97316',
          accentHover: '#EA580C',
          whatsapp: '#16A34A',
          whatsappHover: '#15803D',
          gold: '#FACC15',
          surface: '#F8FAFC',
          ink: '#0F172A',
          muted: '#475569',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(10, 61, 130, 0.08)',
        card: '0 4px 20px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
};
