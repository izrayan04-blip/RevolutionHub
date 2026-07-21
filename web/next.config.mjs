/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Visuels servis depuis /public en WebP via <img> (dimensions réservées => CLS maîtrisé).
  // ESLint ne bloque pas les déploiements de production (le typecheck reste actif).
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
