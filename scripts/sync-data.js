#!/usr/bin/env node

/**
 * 服务器端数据同步脚本
 * 直接从原airankbox系统的数据库读取数据，生成静态JSON文件
 */

const fs = require('fs').promises;
const path = require('path');
const Database = require('better-sqlite3');

// 配置
const CONFIG = {
  // 原系统数据库路径
  dbPath: process.env.DATABASE_PATH || '/var/www/airankbox/server/ai_tools.db',
  // 静态数据输出目录 - 确保API路由能访问到
  outputDir: path.join(__dirname, '../dist'),
  // 数据目录 - 放在dist根目录下的data目录
  dataDir: path.join(__dirname, '../dist/data')
};

console.log('🔄 开始服务器端数据同步...');
console.log(`📊 数据库路径: ${CONFIG.dbPath}`);
console.log(`📁 输出目录: ${CONFIG.outputDir}`);

class ServerDataSync {
  constructor() {
    this.db = null;
  }

  async init() {
    try {
      this.db = new Database(CONFIG.dbPath, { readonly: true });
      console.log('📊 数据库连接成功');
      return true;
    } catch (error) {
      console.error('❌ 数据库连接失败:', error.message);
      return false;
    }
  }

  async ensureDir(dirPath) {
    try {
      await fs.access(dirPath);
    } catch {
      await fs.mkdir(dirPath, { recursive: true });
    }
  }

  async writeJsonFile(filePath, data) {
    await this.ensureDir(path.dirname(filePath));
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    console.log(`✅ 生成数据文件: ${path.relative(CONFIG.outputDir, filePath)}`);
  }

  parseRoleList(rolelistStr) {
    if (!rolelistStr) return [];
    try {
      return JSON.parse(rolelistStr);
    } catch {
      if (rolelistStr.includes(',')) {
        return rolelistStr.split(',').map(r => r.trim().replace(/['"]/g, ''));
      }
      return [rolelistStr.trim().replace(/['"]/g, '')];
    }
  }

  processToolData(tool) {
    return {
      ...tool,
      rolelist: this.parseRoleList(tool.rolelist),
      screenshots: tool.screenshots ? JSON.parse(tool.screenshots) : [],
      is_trending: Boolean(tool.is_trending),
      is_pending: Boolean(tool.is_pending),
      subcategory_names: tool.subcategory_names || tool.subcategory || ''
    };
  }

  async syncAllData() {
    console.log('📊 开始同步所有数据...');

    // 1. 获取分类数据
    const categories = this.db.prepare(`
      SELECT * FROM categories 
      WHERE status = 'active' 
      ORDER BY sort_order ASC, id ASC
    `).all();

    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'categories.json'),
      {
        success: true,
        data: categories,
        total: categories.length,
        generated_at: new Date().toISOString()
      }
    );

    // 2. 获取角色数据
    const roles = this.db.prepare(`
      SELECT * FROM ai_tool_roles 
      ORDER BY sort ASC
    `).all();

    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'roles.json'),
      {
        success: true,
        data: roles,
        total: roles.length,
        generated_at: new Date().toISOString()
      }
    );

    // 3. 获取工具数据
    const allTools = this.db.prepare(`
      SELECT * FROM ai_tools 
      WHERE is_pending = 0 
      ORDER BY created_at DESC
    `).all().map(tool => this.processToolData(tool));

    // 热门工具 (前100)
    const hotTools = allTools
      .filter(tool => tool.is_trending || tool.view_count > 10)
      .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
      .slice(0, 100);

    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'hot-tools.json'),
      {
        success: true,
        data: hotTools,
        total: hotTools.length,
        generated_at: new Date().toISOString()
      }
    );

    // 最新工具 (前50)
    const latestTools = allTools.slice(0, 50);
    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'latest-tools.json'),
      {
        success: true,
        data: latestTools,
        total: latestTools.length,
        generated_at: new Date().toISOString()
      }
    );

    // 4. 获取资讯数据
    const allNews = this.db.prepare(`
      SELECT * FROM ai_news 
      WHERE status = 'published'
      ORDER BY created_at DESC
    `).all();

    // 推荐资讯
    const featuredNews = allNews
      .filter(news => news.is_featured)
      .slice(0, 20);

    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'featured-news.json'),
      {
        success: true,
        data: featuredNews,
        total: featuredNews.length,
        generated_at: new Date().toISOString()
      }
    );

    // 最新资讯
    const latestNews = allNews.slice(0, 50);
    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'latest-news.json'),
      {
        success: true,
        data: latestNews,
        total: latestNews.length,
        generated_at: new Date().toISOString()
      }
    );

    // 资讯列表
    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'news-list.json'),
      {
        success: true,
        data: allNews,
        total: allNews.length,
        generated_at: new Date().toISOString()
      }
    );

    // 5. 获取广告数据
    const advertisements = this.db.prepare(`
      SELECT * FROM advertisements 
      WHERE status = 'active'
      ORDER BY position, sort_order
    `).all();

    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'advertisements.json'),
      {
        success: true,
        data: advertisements,
        total: advertisements.length,
        generated_at: new Date().toISOString()
      }
    );

    // 6. 生成首页数据
    await this.writeJsonFile(
      path.join(CONFIG.dataDir, 'homepage.json'),
      {
        success: true,
        data: {
          hotTools: hotTools.slice(0, 12),
          latestTools: latestTools.slice(0, 12),
          featuredNews: featuredNews.slice(0, 6),
          categories: categories.slice(0, 10),
          advertisements: advertisements.filter(ad => 
            ['homepage_banner', 'homepage_sidebar'].includes(ad.position)
          )
        },
        generated_at: new Date().toISOString()
      }
    );

    // 7. 生成排行榜数据
    await this.syncRankingData(roles, allTools);

    // 8. 生成工具详情数据
    await this.syncToolDetails(allTools);

    // 9. 生成资讯详情数据
    await this.syncNewsDetails(allNews);

    console.log('✅ 所有数据同步完成！');
  }

  async syncRankingData(roles, allTools) {
    console.log('📊 生成排行榜数据...');

    // 确保排行榜目录存在
    const rankingDir = path.join(CONFIG.dataDir, 'ranking');
    await this.ensureDir(rankingDir);

    // 生成总排行榜
    const overallRanking = allTools
      .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
      .slice(0, 100)
      .map((tool, index) => ({
        ...tool,
        rank_position: index + 1
      }));

    await this.writeJsonFile(
      path.join(rankingDir, 'overall.json'),
      {
        success: true,
        data: overallRanking,
        total: overallRanking.length,
        role: 'overall',
        role_name: '通用排行榜',
        generated_at: new Date().toISOString()
      }
    );

    // 生成各角色排行榜
    for (const role of roles) {
      const roleTools = allTools
        .filter(tool => tool.rolelist && tool.rolelist.includes(role.code))
        .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
        .slice(0, 100)
        .map((tool, index) => ({
          ...tool,
          rank_position: index + 1
        }));

      await this.writeJsonFile(
        path.join(rankingDir, `${role.code}.json`),
        {
          success: true,
          data: roleTools,
          total: roleTools.length,
          role: role.code,
          role_name: role.name,
          description: role.sceneText,
          generated_at: new Date().toISOString()
        }
      );
    }
  }

  async syncToolDetails(allTools) {
    console.log('📊 生成工具详情数据...');

    const toolsDir = path.join(CONFIG.dataDir, 'tools');
    await this.ensureDir(toolsDir);

    let count = 0;
    for (const tool of allTools) {
      if (!tool.id) continue;

      // 获取相似工具
      const similarTools = allTools
        .filter(t => t.id !== tool.id && t.category === tool.category)
        .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
        .slice(0, 6);

      await this.writeJsonFile(
        path.join(toolsDir, `${tool.id}.json`),
        {
          success: true,
          data: {
            ...tool,
            similarTools
          },
          generated_at: new Date().toISOString()
        }
      );

      count++;
      if (count % 100 === 0) {
        console.log(`  已处理 ${count}/${allTools.length} 个工具详情`);
      }
    }

    console.log(`✅ 工具详情数据生成完成，共 ${count} 个`);
  }

  async syncNewsDetails(allNews) {
    console.log('📊 生成资讯详情数据...');

    const newsDir = path.join(CONFIG.dataDir, 'news');
    await this.ensureDir(newsDir);

    let count = 0;
    for (const news of allNews) {
      if (!news.id) continue;

      // 获取相关资讯
      const relatedNews = allNews
        .filter(n => n.id !== news.id)
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 6);

      await this.writeJsonFile(
        path.join(newsDir, `${news.id}.json`),
        {
          success: true,
          data: {
            ...news,
            relatedNews
          },
          generated_at: new Date().toISOString()
        }
      );

      count++;
    }

    console.log(`✅ 资讯详情数据生成完成，共 ${count} 个`);
  }

  close() {
    if (this.db) {
      this.db.close();
      console.log('📊 数据库连接已关闭');
    }
  }
}

// 主函数
async function main() {
  const syncService = new ServerDataSync();

  try {
    const initialized = await syncService.init();
    if (!initialized) {
      process.exit(1);
    }

    await syncService.syncAllData();
    console.log('🎉 数据同步完成！');
  } catch (error) {
    console.error('❌ 数据同步失败:', error);
    process.exit(1);
  } finally {
    syncService.close();
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  main();
}

module.exports = ServerDataSync;