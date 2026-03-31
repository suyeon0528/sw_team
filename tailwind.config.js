/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🐝 보카이브 전용 꿀벌 팔레트 등록!
        honey: "#F59E0B",
        beeswax: "#B45309",
        pollen: "#FBBF24",
        hive: "#FFFBEB",
      },
      // 🍯 대시보드나 버튼에 쓸 커스텀 애니메이션
      animation: {
        'bounce-slow': 'bounce 3s infinite',
      }
    },
  },
  plugins: [],
}