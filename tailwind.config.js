export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    900: '#1a365d',
                    800: '#1e40af',
                },
                blue: {
                    500: '#3b82f6',
                }
            },
            aspectRatio: {
                'a4': '1 / 1.414',
            }
        },
    },
    plugins: [],
}
