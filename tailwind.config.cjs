module.exports = { content: ['./index.html', './js/**/*.js'], ...{
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Nunito', 'sans-serif'],
                        urdu: ['"Noto Naskh Arabic"', '"Segoe UI"', 'Tahoma', 'sans-serif'],
                    },
                    colors: {
                        cream: { 50: 'rgb(var(--soft0,253 251 247) / <alpha-value>)', 100: 'rgb(var(--soft,248 244 234) / <alpha-value>)', 200: 'rgb(var(--line,239 231 212) / <alpha-value>)' },
                        slate: { 100: 'rgb(var(--soft,241 245 249) / <alpha-value>)', 200: 'rgb(var(--line,226 232 240) / <alpha-value>)', 300: 'rgb(var(--line,203 213 225) / <alpha-value>)', 400: 'rgb(var(--ink3,148 163 184) / <alpha-value>)', 500: 'rgb(var(--ink3,100 116 139) / <alpha-value>)', 600: 'rgb(var(--ink2,71 85 105) / <alpha-value>)', 700: 'rgb(var(--ink2,51 65 85) / <alpha-value>)', 800: 'rgb(var(--ink,30 41 59) / <alpha-value>)', 900: 'rgb(var(--ink,15 23 42) / <alpha-value>)' },
                        garden: { 50: 'rgb(var(--accsoft,240 253 244) / <alpha-value>)', 100: 'rgb(var(--accsoft,220 252 231) / <alpha-value>)', 200: 'rgb(var(--accsoft,187 247 208) / <alpha-value>)', 400: 'rgb(var(--acc,74 222 128) / <alpha-value>)', 500: 'rgb(var(--acc,34 197 94) / <alpha-value>)', 600: 'rgb(var(--acc,22 163 74) / <alpha-value>)', 700: 'rgb(var(--acctext,21 128 61) / <alpha-value>)' },
                        sunny: { 100: '#FEF9C3', 400: '#FACC15', 500: '#EAB308', 600: '#CA8A04' },
                        skybrand: { 100: '#E0F2FE', 500: '#0EA5E9', 600: '#0284C7' }
                    },
                    boxShadow: {
                        '3d-green': '0 4px 0 rgb(var(--accdark,21 128 61))',
                        '3d-green-active': '0 1px 0 rgb(var(--accdark,21 128 61))',
                        '3d-yellow': '0 4px 0 #CA8A04',
                        '3d-blue': '0 4px 0 #0284C7',
                        '3d-gray': '0 4px 0 #CBD5E1',
                        'card': '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.02)',
                    }
                }
            }
        } };
