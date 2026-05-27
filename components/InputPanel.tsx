import type { Audience, Duration, VideoStyle } from "@/types/script";
import { Sparkles } from "lucide-react";

interface InputPanelProps {
  topic: string;
  audience: Audience;
  style: VideoStyle;
  duration: Duration;
  isLoading: boolean;
  onTopicChange: (value: string) => void;
  onAudienceChange: (value: Audience) => void;
  onStyleChange: (value: VideoStyle) => void;
  onDurationChange: (value: Duration) => void;
  onGenerate: () => void;
}

const AUDIENCE_OPTIONS: Audience[] = ["小学", "初中", "高中"];
const STYLE_OPTIONS: VideoStyle[] = ["幽默搞笑", "严谨科普", "情感励志"];
const DURATION_OPTIONS: Duration[] = ["60秒", "90秒", "3分钟"];

/** Shadcn 风格 Select 样式 */
const selectClass =
  "w-full rounded-btn border border-gray-200 bg-white px-3 py-2.5 text-sm text-text outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

/**
 * 左侧输入面板
 */
export default function InputPanel({
  topic,
  audience,
  style,
  duration,
  isLoading,
  onTopicChange,
  onAudienceChange,
  onStyleChange,
  onDurationChange,
  onGenerate,
}: InputPanelProps) {
  return (
    <div className="w-[320px] shrink-0 rounded-card bg-white p-6 shadow-card">
      <h2 className="mb-5 text-base font-bold text-text">脚本配置</h2>

      <div className="space-y-4">
        {/* 知识点输入 */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">
            知识点
          </label>
          <textarea
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            placeholder="请输入知识点（如：勾股定理、牛顿第一定律、光合作用）"
            rows={3}
            disabled={isLoading}
            className="w-full resize-none rounded-btn border border-gray-200 px-3 py-2.5 text-sm text-text placeholder:text-text-muted outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
          />
        </div>

        {/* 目标受众 */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">
            目标受众
          </label>
          <select
            value={audience}
            onChange={(e) => onAudienceChange(e.target.value as Audience)}
            disabled={isLoading}
            className={selectClass}
          >
            {AUDIENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 视频风格 */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">
            视频风格
          </label>
          <select
            value={style}
            onChange={(e) => onStyleChange(e.target.value as VideoStyle)}
            disabled={isLoading}
            className={selectClass}
          >
            {STYLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 视频时长 */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">
            视频时长
          </label>
          <select
            value={duration}
            onChange={(e) => onDurationChange(e.target.value as Duration)}
            disabled={isLoading}
            className={selectClass}
          >
            {DURATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 生成按钮 */}
        <button
          onClick={onGenerate}
          disabled={isLoading || !topic.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-btn bg-primary py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" />
          {isLoading ? "生成中..." : "生成脚本"}
        </button>

        <p className="text-center text-xs text-text-muted">
          由 DeepSeek AI 驱动
        </p>
      </div>
    </div>
  );
}
