import tailwindAnimate from 'tailwindcss-animate';
import containerQuery from '@tailwindcss/container-queries';
import intersect from 'tailwindcss-intersect';

export default {
    darkMode: ['class'],
    content: [
        './index.html',
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
        './node_modules/streamdown/dist/**/*.js'
    ],
    safelist: ['border', 'border-border'],
    prefix: '',
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'hsl(var(--border))',
                borderColor: {
                    border: 'hsl(var(--border))'
                },
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))',
                    glow: 'hsl(var(--primary-glow))'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                success: {
                    DEFAULT: 'hsl(var(--success))',
                    foreground: 'hsl(var(--success-foreground))'
                },
                info: {
                    DEFAULT: 'hsl(var(--info))',
                    foreground: 'hsl(var(--info-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                    free: 'hsl(var(--accent-free))',
                    paid: 'hsl(var(--accent-paid))',
                    oss: 'hsl(var(--accent-oss))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                sidebar: {
                    DEFAULT: 'hsl(var(--sidebar-background))',
                    background: 'hsl(var(--sidebar-background))',
                    foreground: 'hsl(var(--sidebar-foreground))',
                    primary: 'hsl(var(--sidebar-primary))',
                    'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
                    accent: 'hsl(var(--sidebar-accent))',
                    'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
                    border: 'hsl(var(--sidebar-border))',
                    ring: 'hsl(var(--sidebar-ring))'
                },
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))'
                },
                member: {
                    bg: 'hsl(var(--member-bg))',
                    border: 'hsl(var(--member-border))'
                },
                ad: {
                    bg: 'hsl(var(--ad-bg))',
                    border: 'hsl(var(--ad-border))'
                }
            },
            borderRadius: {
                lg: 'var(--radius)', /* 12px */
                md: 'calc(var(--radius) - 4px)', /* 8px */
                sm: 'calc(var(--radius) - 8px)', /* 4px */
                xl: '1rem', /* 16px */
                '2xl': '1.5rem' /* 24px */
            },
            spacing: {
                '18': '4.5rem', /* 72px */
                '88': '22rem', /* 352px */
                '128': '32rem' /* 512px */
            },
            fontSize: {
                /* 移动端标题 */
                'mobile-h1': ['1.5rem', { lineHeight: '2rem', fontWeight: '700' }], /* 24px */
                'mobile-h2': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '700' }], /* 20px */
                /* PC端标题 */
                'desktop-h1': ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }], /* 32px */
                'desktop-h2': ['1.5rem', { lineHeight: '2rem', fontWeight: '700' }], /* 24px */
            },
            boxShadow: {
                'card': '0 4px 12px rgba(0, 0, 0, 0.06)',
                'card-hover': '0 12px 24px rgba(0, 0, 0, 0.12)',
                'glass': '0 8px 16px rgba(0, 0, 0, 0.08)',
                'neon': '0 0 20px hsl(var(--primary) / 0.5), 0 0 40px hsl(var(--primary) / 0.3)',
                'float': '0 8px 24px rgba(0, 0, 0, 0.12)'
            },
            keyframes: {
                'accordion-down': {
                    from: {
                        height: '0'
                    },
                    to: {
                        height: 'var(--radix-accordion-content-height)'
                    }
                },
                'accordion-up': {
                    from: {
                        height: 'var(--radix-accordion-content-height)'
                    },
                    to: {
                        height: '0'
                    }
                },
                'fade-in': {
                    from: {
                        opacity: '0',
                        transform: 'translateY(10px)'
                    },
                    to: {
                        opacity: '1',
                        transform: 'translateY(0)'
                    }
                },
                'slide-in': {
                    from: {
                        opacity: '0',
                        transform: 'translateX(-20px)'
                    },
                    to: {
                        opacity: '1',
                        transform: 'translateX(0)'
                    }
                },
                'wave': {
                    '0%, 100%': {
                        transform: 'scaleY(1)'
                    },
                    '50%': {
                        transform: 'scaleY(1.5)'
                    }
                },
                'flow': {
                    '0%': {
                        transform: 'translate(-50%, -50%) rotate(0deg)'
                    },
                    '100%': {
                        transform: 'translate(-50%, -50%) rotate(360deg)'
                    }
                },
                'ripple': {
                    '0%': {
                        width: '0',
                        height: '0',
                        opacity: '0.5'
                    },
                    '100%': {
                        width: '200px',
                        height: '200px',
                        opacity: '0'
                    }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'fade-in': 'fade-in 0.3s ease-out',
                'slide-in': 'slide-in 0.3s ease-out',
                'wave': 'wave 1s ease-in-out infinite',
                'flow': 'flow 3s linear infinite',
                'ripple': 'ripple 0.6s ease-out'
            },
            transitionDuration: {
                '200': '200ms',
                '300': '300ms',
                '500': '500ms'
            }
        }
    },
    plugins: [
        tailwindAnimate,
        containerQuery,
        intersect,
        function ({addUtilities}) {
            addUtilities(
                {
                    '.border-t-solid': {'border-top-style': 'solid'},
                    '.border-r-solid': {'border-right-style': 'solid'},
                    '.border-b-solid': {'border-bottom-style': 'solid'},
                    '.border-l-solid': {'border-left-style': 'solid'},
                    '.border-t-dashed': {'border-top-style': 'dashed'},
                    '.border-r-dashed': {'border-right-style': 'dashed'},
                    '.border-b-dashed': {'border-bottom-style': 'dashed'},
                    '.border-l-dashed': {'border-left-style': 'dashed'},
                    '.border-t-dotted': {'border-top-style': 'dotted'},
                    '.border-r-dotted': {'border-right-style': 'dotted'},
                    '.border-b-dotted': {'border-bottom-style': 'dotted'},
                    '.border-l-dotted': {'border-left-style': 'dotted'},
                },
                ['responsive']
            );
        },
    ],
};
