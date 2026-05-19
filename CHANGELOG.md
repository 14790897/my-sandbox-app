# Changelog

## [1.0.2] - 2026-05-19

### ✨ 新功能

- 创建了 **AI Sandbox 代码执行器** (`ai-sandbox.ts`)
- AI 可以安全地在沙箱中执行 JavaScript/Python 代码
- 支持执行系统命令
- 提供清晰的执行结果（成功/失败、输出、错误、退出码）
- 自动资源清理机制

### 🔧 配置更新

- AISandbox 类支持 JavaScript 和 Python 两种语言
- 提供初始化、执行、关闭的完整生命周期管理

### 📝 AI 使用方法

```typescript
import { AISandbox } from './ai-sandbox';

const aiSandbox = new AISandbox();
await aiSandbox.initialize();

// 执行 JavaScript 代码
const result = await aiSandbox.executeCode(`
  console.log('Hello from AI!');
  const sum = 1 + 2;
  console.log('Sum:', sum);
`);

console.log('执行结果:', result.output);
await aiSandbox.close();
```

---

## [1.0.1] - 2026-05-19

### ✨ 新功能

- 创建了 **Vercel Sandbox 代码游乐场**，展示沙箱的强大能力
- 添加 GitHub 仓库克隆功能（自动克隆 Next.js 仓库）
- 添加系统信息展示（CPU、内存、操作系统）
- 添加趣味 Node.js 脚本，展示沙箱环境信息
- 添加精美的 ASCII 艺术展示

### 🔧 配置更新

- 配置沙箱资源：2核 CPU，5分钟超时
- 添加端口配置（3000端口）
- 使用 node24 运行时环境

### 🐛 修复

- 修复了端口路由问题（需要在创建时指定 ports 参数）
- 替换了 neofetch（Amazon Linux 2023 不支持）为 ASCII 艺术展示

### 📝 使用方法

```bash
npx tsx index.ts
```

运行后将展示：
1. 沙箱环境创建成功信息
2. 克隆 Next.js 仓库过程
3. 项目目录结构
4. 系统资源信息
5. Node.js 脚本执行结果
6. ASCII 艺术展示
