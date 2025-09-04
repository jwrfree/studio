
import type {Config} from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

export default {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx}',
    './src/context/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
          background: "hsl(var(--success-background))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        category: {
            green: 'hsl(142, 71%, 40%)', // Gaji
            blue: 'hsl(221, 83%, 53%)',  // Freelance
            purple: 'hsl(262, 83%, 58%)',// Investasi
            orange: 'hsl(25, 95%, 53%)', // Makanan & Minuman
            pink: 'hsl(322, 79%, 56%)',  // Belanja
            indigo: 'hsl(243, 75%, 59%)',// Tempat Tinggal
            yellow: 'hsl(48, 96%, 53%)', // Transportasi
            red: 'hsl(0, 72%, 51%)',     // Tagihan & Kesehatan
            cyan: 'hsl(183, 81%, 45%)',  // Hiburan
            rose: 'hsl(340, 82%, 60%)',  // Hadiah
            teal: 'hsl(168, 76%, 42%)',  // Pendidikan
        },
        'category-bg': {
            green: 'hsl(142, 80%, 96%)',
            blue: 'hsl(221, 90%, 96%)',
            purple: 'hsl(262, 95%, 97%)',
            orange: 'hsl(25, 100%, 96%)',
            pink: 'hsl(322, 100%, 97%)',
            indigo: 'hsl(243, 100%, 97%)',
            yellow: 'hsl(48, 100%, 96%)',
            red: 'hsl(0, 100%, 97%)',
            cyan: 'hsl(183, 90%, 96%)',
            rose: 'hsl(340, 100%, 97%)',
            teal: 'hsl(168, 85%, 96%)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
       transitionTimingFunction: {
        apple: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'fade-in': {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
        },
        'fade-in-up': {
            '0%': {
                opacity: '0',
                transform: 'translateY(10px)'
            },
            '100%': {
                opacity: '1',
                transform: 'translateY(0)'
            },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
      spacing: {
        '0': '0',
        '1': '0.25rem', // 4px
        '2': '0.5rem', // 8px
        '3': '0.75rem', // 12px
        '4': '1rem', // 16px
        '5': '1.25rem', // 20px
        '6': '1.5rem', // 24px
        '7': '1.75rem', // 28px
        '8': '2rem', // 32px
        '9': '2.25rem', // 36px
        '10': '2.5rem', // 40px
        '11': '2.75rem', // 44px
        '12': '3rem', // 48px
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    plugin(function ({ addBase }) {
      addBase({
        '.text-display': {
          '@apply text-3xl font-bold tracking-tight lg:text-4xl': {},
        },
        '.text-heading-1': {
          '@apply text-xl font-bold tracking-tight': {},
        },
        '.text-heading-2': {
          '@apply text-lg font-bold tracking-tight': {},
        },
        '.text-heading-3': {
          '@apply text-base font-semibold tracking-tight': {},
        },
        '.text-body': {
          '@apply text-base': {},
        },
        '.text-body-sm': {
          '@apply text-sm': {},
        },
        '.text-caption': {
          '@apply text-xs': {},
        },
      });
    }),
  ],
} satisfies Config;
