"use client";

import ScriptCard from "@/components/ScriptCard";
import SkeletonLoader from "@/components/SkeletonLoader";
import EmptyState from "@/components/EmptyState";
import {
  formatRawMarkdownForCopy,
  formatScriptForCopy,
  parseScriptMarkdown,
} from "@/lib/parseScript";
import type { GenerateStatus, ParsedScript } from "@/types/script";
import { Clock, Copy, Lightbulb, RefreshCw } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";

interface OutputAreaProps {
  status: GenerateStatus;
  streamedText: string;
  onRegenerate: () => void;
}

/**
 * 右侧输出区域
 */
export default function OutputArea({
  status,
  streamedText,
  onRegenerate,
}: OutputAreaProps) {
  const [copied, setCopied] = useState(false);

  const parsedScript: ParsedScript | null = useMemo(() => {
    if (status !== "done" || !streamedText.trim()) return null;
    const parsed = parseScriptMarkdown(streamedText);
    if (!parsed.title && parsed.scenes.length === 0) return null;
    return parsed;
  }, [status, streamedText]);

  const handleCopy = useCallback(async () => {
    const text = parsedScript
      ? formatScriptForCopy(parsedScript)
      : formatRawMarkdownForCopy(streamedText);

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API 不可用时静默失败
    }
  }, [parsedScript, streamedText]);

  // 空状态
  if (status === "idle") {
    return (
      <div className="flex-1 rounded-card bg-white shadow-card">
        <EmptyState />
      </div>
    );
  }

  // 加载骨架屏（尚未收到流式数据）
  if (status === "loading") {
    return (
      <div className="flex-1">
        <SkeletonLoader />
      </div>
    );
  }

  // 流式输出中 — 实时 Markdown 渲染
  if (status === "streaming") {
    return (
      <div className="flex-1 space-y-4">
        <div className="rounded-card bg-white p-6 shadow-card">
          <div className="mb-2 flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-sm text-text-muted">正在生成脚本...</span>
          </div>
          <div className="prose prose-sm max-w-none text-text">
            <ReactMarkdown>{streamedText}</ReactMarkdown>
          </div>
        </div>
      </div>
    );
  }

  // 错误状态
  if (status === "error") {
    return (
      <div className="flex-1 rounded-card bg-white p-8 shadow-card text-center">
        <p className="text-sm text-red-500">{streamedText || "生成失败，请重试"}</p>
        <button
          onClick={onRegenerate}
          className="mt-4 inline-flex items-center gap-2 rounded-btn bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover"
        >
          <RefreshCw className="h-4 w-4" />
          重新生成
        </button>
      </div>
    );
  }

  // 生成完成 — 结构化展示
  const script = parsedScript;

  // 若解析失败，回退到 Markdown 渲染
  if (!script) {
    return (
      <div className="flex-1 space-y-4">
        <div className="flex justify-end gap-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-btn border border-gray-200 bg-white px-3 py-1.5 text-sm text-text transition-colors hover:bg-gray-50"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "已复制 ✓" : "一键复制全部"}
          </button>
          <button
            onClick={onRegenerate}
            className="inline-flex items-center gap-1.5 rounded-btn bg-primary px-3 py-1.5 text-sm text-white hover:bg-primary-hover"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            重新生成
          </button>
        </div>
        <div className="rounded-card bg-white p-6 shadow-card prose prose-sm max-w-none">
          <ReactMarkdown>{streamedText}</ReactMarkdown>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4">
      {/* 操作按钮栏 */}
      <div className="flex justify-end gap-2">
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-btn border border-gray-200 bg-white px-3 py-1.5 text-sm text-text transition-colors hover:bg-gray-50"
        >
          <Copy className="h-3.5 w-3.5" />
          {copied ? "已复制 ✓" : "一键复制全部"}
        </button>
        <button
          onClick={onRegenerate}
          className="inline-flex items-center gap-1.5 rounded-btn bg-primary px-3 py-1.5 text-sm text-white hover:bg-primary-hover"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          重新生成
        </button>
      </div>

      {/* 顶部信息卡片 */}
      <div className="rounded-card bg-white p-6 shadow-card">
        <h2 className="mb-3 text-xl font-bold text-text">{script.title}</h2>
        <div className="flex flex-wrap items-center gap-3">
          {script.coverText && (
            <span className="rounded-badge bg-primary-light px-2.5 py-1 text-sm font-medium text-primary">
              {script.coverText}
            </span>
          )}
          {script.estimatedDuration && (
            <span className="flex items-center gap-1 text-sm text-text-muted">
              <Clock className="h-3.5 w-3.5" />
              {script.estimatedDuration}
            </span>
          )}
        </div>
      </div>

      {/* 分镜列表 */}
      <div className="space-y-3">
        {script.scenes.map((scene) => (
          <ScriptCard key={scene.number} scene={scene} />
        ))}
      </div>

      {/* 创作备注 */}
      {script.notes && (
        <div className="rounded-card bg-primary-bg p-5">
          <div className="mb-2 flex items-center gap-1.5 text-sm font-medium text-primary">
            <Lightbulb className="h-4 w-4" />
            创作备注
          </div>
          <p className="text-sm leading-relaxed text-text">{script.notes}</p>
        </div>
      )}
    </div>
  );
}
