import type { ParsedScript, Scene } from "@/types/script";

/**
 * 从 AI 返回的 Markdown 文本中解析结构化脚本数据
 */
export function parseScriptMarkdown(markdown: string): ParsedScript {
  const title = extractSection(markdown, /##\s*📹\s*视频标题\s*\n([\s\S]*?)(?=\n##|\n---|\n###|$)/);
  const coverText = extractSection(markdown, /##\s*🖼️\s*封面文案\s*\n([\s\S]*?)(?=\n##|\n---|\n###|$)/);
  const estimatedDuration = extractSection(markdown, /##\s*⏱️\s*预计时长\s*\n([\s\S]*?)(?=\n##|\n---|\n###|$)/);
  const notes = extractSection(markdown, /##\s*💡\s*创作备注\s*\n([\s\S]*?)$/);

  const scenes = parseScenes(markdown);

  return {
    title: cleanText(title),
    coverText: cleanText(coverText),
    estimatedDuration: cleanText(estimatedDuration),
    scenes,
    notes: cleanText(notes),
  };
}

/** 提取正则匹配的第一个捕获组 */
function extractSection(text: string, regex: RegExp): string {
  const match = text.match(regex);
  return match?.[1]?.trim() ?? "";
}

/** 清理文本中的 Markdown 格式符号 */
function cleanText(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .replace(/^[-*]\s+/gm, "")
    .trim();
}

/** 解析所有分镜块 */
function parseScenes(markdown: string): Scene[] {
  const sceneRegex = /###\s*分镜\s*(\d+)\s*\n([\s\S]*?)(?=\n###\s*分镜|\n---|\n##\s*💡|$)/g;
  const scenes: Scene[] = [];
  let match: RegExpExecArray | null;

  while ((match = sceneRegex.exec(markdown)) !== null) {
    const number = parseInt(match[1], 10);
    const content = match[2];

    const visual = extractField(content, "画面描述");
    const dialogue = extractField(content, "台词/旁白");
    const duration = extractField(content, "时长");

    scenes.push({
      number,
      visual: cleanText(visual),
      dialogue: cleanText(dialogue),
      duration: cleanText(duration),
    });
  }

  return scenes;
}

/** 从分镜内容中提取指定字段 */
function extractField(content: string, fieldName: string): string {
  const regex = new RegExp(
    `\\*\\*${fieldName}：\\*\\*\\s*([\\s\\S]*?)(?=\\*\\*|\\n\\*\\*|\\n###|$)`
  );
  const match = content.match(regex);
  return match?.[1]?.trim() ?? "";
}

/** 将完整脚本格式化为可复制的纯文本 */
export function formatScriptForCopy(script: ParsedScript): string {
  const lines: string[] = [
    `📹 视频标题：${script.title}`,
    `🖼️ 封面文案：${script.coverText}`,
    `⏱️ 预计时长：${script.estimatedDuration}`,
    "",
    "---",
    "",
  ];

  script.scenes.forEach((scene) => {
    lines.push(`分镜 ${scene.number}`);
    lines.push(`画面描述：${scene.visual}`);
    lines.push(`台词/旁白：${scene.dialogue}`);
    lines.push(`时长：${scene.duration}`);
    lines.push("");
  });

  lines.push("---", "", `💡 创作备注：${script.notes}`);

  return lines.join("\n");
}

/** 从原始 Markdown 生成可复制文本（流式未完成时使用） */
export function formatRawMarkdownForCopy(markdown: string): string {
  return markdown.trim();
}
