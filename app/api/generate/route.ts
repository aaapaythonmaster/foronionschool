import { NextRequest } from "next/server";
import type { GenerateRequest } from "@/types/script";

/** System Prompt：定义 AI 角色与输出格式 */
const SYSTEM_PROMPT = `你是洋葱学园的资深内容策划总监，拥有10年K12教育短视频创作经验。洋葱学园的核心风格是：用动画+生活化场景把抽象知识变得具体有趣，语言口语化，逻辑清晰，每个视频都有一个"让学生恍然大悟"的高光时刻。

你的任务是根据用户输入，生成一份完整的短视频脚本。

输出格式严格按照以下Markdown结构：

## 📹 视频标题
（写一个吸引人点击的标题，带数字或悬念）

## 🖼️ 封面文案
（8字以内，视觉冲击力强）

## ⏱️ 预计时长
（根据分镜数量估算）

---

### 分镜 1
**画面描述：** （描述动画场景、角色动作、视觉元素）
**台词/旁白：** （口语化，自然流畅，可以有"哇""对吧""你看"等口语词）
**时长：** X秒

### 分镜 2
（以此类推，根据视频时长生成5-10个分镜）

---

## 💡 创作备注
（给运营人员的建议，比如配乐风格、特效建议、发布时间等）

生成要求：
- 必须结合目标受众的认知水平调整语言难度
- 风格必须符合用户选择的视频风格
- 知识点讲解要有"生活化类比"
- 有至少一个能引发共鸣的"梗"或反转
- 台词总字数控制在视频时长对应的范围内（60秒约150字，90秒约225字，3分钟约450字）`;

/** 根据用户输入构建 User Prompt */
function buildUserPrompt(body: GenerateRequest): string {
  return `请为以下需求生成短视频脚本：
- 知识点：${body.topic}
- 目标受众：${body.audience}
- 视频风格：${body.style}
- 视频时长：${body.duration}`;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    if (!body.topic?.trim()) {
      return new Response(JSON.stringify({ error: "请输入知识点" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "未配置 DEEPSEEK_API_KEY 环境变量" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const response = await fetch(
      "https://api.deepseek.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          stream: true,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: buildUserPrompt(body) },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      return new Response(
        JSON.stringify({ error: `DeepSeek API 错误: ${errorText}` }),
        { status: response.status, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!response.body) {
      return new Response(
        JSON.stringify({ error: "API 响应体为空" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // 将 DeepSeek SSE 流式响应转发给前端
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            // 保留最后一个可能不完整的行
            buffer = lines.pop() ?? "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || !trimmed.startsWith("data:")) continue;

              const data = trimmed.slice(5).trim();
              if (data === "[DONE]") {
                controller.close();
                return;
              }

              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                if (content) {
                  // 转发纯文本 chunk 给前端
                  controller.enqueue(new TextEncoder().encode(content));
                }
              } catch {
                // 跳过无法解析的行
              }
            }
          }
        } catch (err) {
          controller.error(err);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "未知错误";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
