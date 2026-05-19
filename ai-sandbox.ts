import { config } from "dotenv";
config({ path: ".env.local" });

import { Sandbox } from "@vercel/sandbox";

export class AISandbox {
  private sandbox: Sandbox | null = null;

  async initialize(): Promise<void> {
    console.log("🤖 AI Sandbox 正在初始化...");
    this.sandbox = await Sandbox.create({
      resources: { vcpus: 2 },
      timeout: 5 * 60 * 1000,
      runtime: "node24",
    });
    console.log("✅ AI Sandbox 初始化完成！");
  }

  async executeCode(code: string, language: "javascript" | "python" = "javascript"): Promise<{
    success: boolean;
    output: string;
    error: string;
    exitCode: number;
  }> {
    if (!this.sandbox) {
      throw new Error("Sandbox 未初始化，请先调用 initialize()");
    }

    let result;

    try {
      console.log(`📝 正在执行 ${language} 代码...`);
      
      if (language === "javascript") {
        result = await this.sandbox.runCommand({
          cmd: "node",
          args: ["-e", code],
        });
      } else {
        result = await this.sandbox.runCommand({
          cmd: "python3",
          args: ["-c", code],
        });
      }

      const stdout = await result.stdout();
      const stderr = await result.stderr();

      return {
        success: result.exitCode === 0,
        output: stdout,
        error: stderr,
        exitCode: result.exitCode,
      };
    } catch (err) {
      return {
        success: false,
        output: "",
        error: err instanceof Error ? err.message : "未知错误",
        exitCode: -1,
      };
    }
  }

  async executeCommand(command: string, args: string[]): Promise<{
    success: boolean;
    output: string;
    error: string;
    exitCode: number;
  }> {
    if (!this.sandbox) {
      throw new Error("Sandbox 未初始化，请先调用 initialize()");
    }

    try {
      console.log(`🔧 正在执行命令: ${command} ${args.join(" ")}`);
      
      const result = await this.sandbox.runCommand({
        cmd: command,
        args: args,
      });

      const stdout = await result.stdout();
      const stderr = await result.stderr();

      return {
        success: result.exitCode === 0,
        output: stdout,
        error: stderr,
        exitCode: result.exitCode,
      };
    } catch (err) {
      return {
        success: false,
        output: "",
        error: err instanceof Error ? err.message : "未知错误",
        exitCode: -1,
      };
    }
  }

  async close(): Promise<void> {
    if (this.sandbox) {
      console.log("👋 正在关闭沙箱...");
      try {
        await this.sandbox.stop({ blocking: true });
        console.log("✅ 沙箱已成功停止");
      } catch (err) {
        console.log("⚠️ 停止沙箱时出错:", err instanceof Error ? err.message : err);
      }
      this.sandbox = null;
    }
  }
}

async function demoAISandbox() {
  const aiSandbox = new AISandbox();
  
  try {
    await aiSandbox.initialize();

    console.log("\n" + "=".repeat(60));
    console.log("🤖 AI Agent 代码执行演示");
    console.log("=".repeat(60) + "\n");

    const code1 = `
const os = require('os');
console.log('系统信息:');
console.log('- CPU:', os.cpus()[0].model);
console.log('- 核心数:', os.cpus().length);
console.log('- 内存:', (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
console.log('- 平台:', os.platform());
`;

    console.log("📌 测试 1: 执行 JavaScript 代码");
    const result1 = await aiSandbox.executeCode(code1);
    console.log("输出:", result1.output);
    if (!result1.success) {
      console.log("错误:", result1.error);
    }

    const code2 = `
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
console.log('斐波那契数列前10项:');
for (let i = 0; i < 10; i++) {
  console.log(\`F(\${i}) = \${fibonacci(i)}\`);
}
`;

    console.log("\n📌 测试 2: 执行计算代码");
    const result2 = await aiSandbox.executeCode(code2);
    console.log("输出:", result2.output);

    console.log("\n📌 测试 3: 执行系统命令");
    const result3 = await aiSandbox.executeCommand("ls", ["-la", "/vercel"]);
    console.log("输出:", result3.output);

  } finally {
    await aiSandbox.close();
  }
}

demoAISandbox().catch(console.error);
