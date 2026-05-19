# Vercel Sandbox 代码游乐场

🚀 一个基于 Vercel Sandbox 的代码执行环境，支持 AI Agent 安全执行代码

## ✨ 功能特性

- **代码执行**：在隔离的沙箱环境中执行 JavaScript/Python 代码
- **系统命令**：支持执行 Linux 系统命令
- **AI 友好**：提供简单易用的 API，方便 AI Agent 使用
- **安全隔离**：基于 Firecracker MicroVM，完全隔离的执行环境
- **资源限制**：可配置 CPU 核心数和内存限制

## 📁 项目结构

```
my-sandbox-app/
├── index.ts          # 代码游乐场演示
├── ai-sandbox.ts     # AI Agent 代码执行器
├── CHANGELOG.md      # 更新日志
├── package.json      # 依赖配置
└── .env.local        # Vercel 认证令牌
```

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 获取认证令牌

```bash
vercel link
vercel env pull
```

### 3. 运行代码游乐场

```bash
npx tsx index.ts
```

### 4. 运行 AI 沙箱演示

```bash
npx tsx ai-sandbox.ts
```

## 🤖 AI Agent 使用指南

### 基础用法

```typescript
import { AISandbox } from './ai-sandbox';

// 创建沙箱实例
const aiSandbox = new AISandbox();

// 初始化沙箱
await aiSandbox.initialize();

// 执行 JavaScript 代码
const result = await aiSandbox.executeCode(`
  console.log('Hello from AI!');
  const sum = 1 + 2 + 3;
  console.log('Sum:', sum);
`);

// 获取执行结果
console.log('成功:', result.success);
console.log('输出:', result.output);
console.log('错误:', result.error);
console.log('退出码:', result.exitCode);

// 执行系统命令
const cmdResult = await aiSandbox.executeCommand('ls', ['-la']);

// 关闭沙箱
await aiSandbox.close();
```

### 执行 Python 代码

```typescript
const result = await aiSandbox.executeCode(`
print("Hello from Python!")
print("Sum:", 1 + 2 + 3)
`, 'python');
```

### 执行系统命令

```typescript
// 查看目录
await aiSandbox.executeCommand('ls', ['-la']);

// 克隆仓库
await aiSandbox.executeCommand('git', ['clone', 'https://github.com/vercel/next.js']);

// 安装依赖
await aiSandbox.executeCommand('npm', ['install']);
```

## 🔧 API 文档

### AISandbox 类

| 方法 | 描述 | 参数 | 返回值 |
|------|------|------|--------|
| `initialize()` | 初始化沙箱环境 | 无 | `Promise<void>` |
| `executeCode(code, language)` | 执行代码 | `code`: 代码字符串, `language`: 'javascript' \| 'python' | `Promise<{ success, output, error, exitCode }>` |
| `executeCommand(cmd, args)` | 执行系统命令 | `cmd`: 命令名称, `args`: 参数数组 | `Promise<{ success, output, error, exitCode }>` |
| `close()` | 关闭沙箱 | 无 | `Promise<void>` |

### 执行结果格式

```typescript
{
  success: boolean;    // 是否执行成功
  output: string;      // 标准输出
  error: string;       // 错误输出
  exitCode: number;    // 退出码 (0 表示成功)
}
```

## ⚙️ 配置选项

沙箱创建时支持以下配置：

| 选项 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `resources.vcpus` | number | 2 | CPU 核心数 |
| `timeout` | number | 300000 | 超时时间（毫秒） |
| `runtime` | string | 'node24' | 运行时环境 |
| `ports` | number[] | [] | 开放端口列表 |

## 🔒 安全特性

- **隔离执行**：每个沙箱都是独立的 Firecracker MicroVM
- **资源限制**：防止资源滥用
- **超时机制**：自动清理长时间运行的任务
- **权限控制**：默认以非 root 用户执行

## 📝 更新日志

查看 [CHANGELOG.md](CHANGELOG.md) 获取详细更新记录。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

⭐ 由 Vercel Sandbox 驱动
