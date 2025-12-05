import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B35',
          dark: '#E55A2B',
          light: '#FF8C5A',
        },
        background: {
          DEFAULT: '#1A1A1A',
          light: '#2D2D2D',
          lighter: '#3A3A3A',
        },
        text: {
          DEFAULT: '#FFFFFF',
          secondary: '#B0B0B0',
          muted: '#808080',
        },
      },
    },
  },
  plugins: [],
}
export default config



