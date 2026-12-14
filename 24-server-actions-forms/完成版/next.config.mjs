// Next.js 的設定檔。這一天都用預設值，只關掉兩個功能：
// next dev 預設會在專案裡產生給 AI 工具看的 AGENTS.md，這門課這一天不用 AI，所以不產生
/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
