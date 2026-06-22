export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0b0f14',
          900: '#111827',
          700: '#334155',
          500: '#64748b',
          200: '#e5e7eb',
          100: '#f3f4f6',
        },
        accent: {
          600: '#0f766e',
          700: '#115e59',
        },
      },
    },
  },
  plugins: [],
};
