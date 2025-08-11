#!/usr/bin/env node

/**
 * Cloudflare 部署脚本
 * 用于 GitHub Actions 中的自动化部署
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 检查必需的环境变量
const requiredEnvVars = [
  'CLOUDFLARE_API_TOKEN',
  'CLOUDFLARE_ACCOUNT_ID'
];

function checkEnvironment() {
  console.log('🔍 检查环境变量...');
  
  const missing = requiredEnvVars.filter(envVar => !process.env[envVar]);
  
  if (missing.length > 0) {
    console.error('❌ 缺少必需的环境变量:', missing.join(', '));
    process.exit(1);
  }
  
  console.log('✅ 环境变量检查通过');
}

// 创建 wrangler.toml 配置文件
function createWranglerConfig() {
  console.log('📝 生成 wrangler.toml 配置...');
  
  const config = `
name = "${process.env.CLOUDFLARE_PROJECT_NAME || 'ai-sound-generator'}"
main = "src/index.js"
compatibility_date = "2024-01-01"
compatibility_flags = ["nodejs_compat"]

[vars]
NODE_ENV = "production"
NEXT_PUBLIC_APP_URL = "${process.env.NEXT_PUBLIC_APP_URL || ''}"
DATABASE_URL = "${process.env.DATABASE_URL || ''}"
NEXTAUTH_URL = "${process.env.NEXTAUTH_URL || ''}"

# R2 存储绑定
[[r2_buckets]]
binding = "SOUND_BUCKET"
bucket_name = "${process.env.R2_BUCKET_NAME || 'ai-sound-files'}"

# D1 数据库绑定（如果使用）
# [[d1_databases]]
# binding = "DB"
# database_name = "${process.env.D1_DATABASE_NAME || 'ai-sound-db'}"
# database_id = "${process.env.D1_DATABASE_ID || ''}"

# KV 存储绑定（用于缓存）
[[kv_namespaces]]
binding = "CACHE"
id = "${process.env.KV_NAMESPACE_ID || ''}"
`;

  fs.writeFileSync('wrangler.toml', config.trim());
  console.log('✅ wrangler.toml 创建完成');
}

// 构建项目
function buildProject() {
  console.log('🔨 构建项目...');
  
  try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ 项目构建完成');
  } catch (error) {
    console.error('❌ 构建失败:', error.message);
    process.exit(1);
  }
}

// 部署到 Cloudflare
function deployToCloudflare() {
  console.log('🚀 部署到 Cloudflare...');
  
  try {
    // 使用 @opennextjs/cloudflare 进行部署
    execSync('npx opennextjs-cloudflare build', { stdio: 'inherit' });
    execSync('npx opennextjs-cloudflare deploy', { stdio: 'inherit' });
    
    console.log('✅ Cloudflare 部署完成');
  } catch (error) {
    console.error('❌ 部署失败:', error.message);
    process.exit(1);
  }
}

// 主函数
async function main() {
  console.log('🌟 开始 Cloudflare 部署流程...\n');
  
  try {
    checkEnvironment();
    createWranglerConfig();
    buildProject();
    deployToCloudflare();
    
    console.log('\n🎉 部署成功完成！');
    console.log('🔗 请查看 GitHub Actions 日志获取部署URL');
    
  } catch (error) {
    console.error('\n💥 部署过程中出现错误:', error.message);
    process.exit(1);
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  main();
}

module.exports = {
  checkEnvironment,
  createWranglerConfig,
  buildProject,
  deployToCloudflare
};