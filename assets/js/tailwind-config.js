tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#164E3B',
          hover: '#1B5E43'
        },
        secondary: {
          DEFAULT: '#1F2421',
          hover: '#2D3748'
        },
        accent: {
          DEFAULT: '#D4AF37',
          strong: '#8A6500'
        },
        bg: {
          default: '#F8FAFC'
        },
        surface: {
          default: '#FFFFFF',
          card: '#F1F5F9',
          highlight: '#E2E8F0',
          mint: '#E6F4EA'
        },
        border: {
          subtle: '#E2E8F0',
          mint: '#CEEAD6',
          accent: '#D4AF37'
        },
        ink: {
          primary: '#0F172A',
          secondary: '#475569',
          muted: '#64748B'
        },
        feedback: {
          success: '#10B981',
          warning: '#D97706',
          error: '#DC2626',
          info: '#3B82F6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Raleway', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        xs: '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
        sm: '0px 2px 4px 0px rgba(0, 0, 0, 0.06)',
        md: '0px 4px 8px -2px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.06)',
        lg: '0px 12px 24px -4px rgba(0, 0, 0, 0.12)'
      }
    }
  }
};
