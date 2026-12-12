/** @type {import('next').NextConfig} */
const nextConfig = {
  // 정적 export (Vercel 배포). 동적 라우트 대신 ?id= 쿼리스트링 사용
  output: 'export',
  // 각 경로를 folder/index.html 로 생성 (기존 /path/ URL 호환 유지)
  trailingSlash: true,

  turbopack: {
    root: process.cwd(),
  },

  images: {
    // 정적 export는 서버 이미지 최적화 불가 → 끔
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  // 정적 export는 next의 headers()를 못 씀 → 응답 헤더(Permissions-Policy 등)가 필요하면 vercel.json headers로 설정
}

export default nextConfig
