import type { Scene } from "@/types/script";
import { Clock, Film, MessageSquare } from "lucide-react";

interface ScriptCardProps {
  scene: Scene;
}

/**
 * 分镜展示卡片组件
 * 左侧蓝紫色圆形编号 + 画面描述 + 台词/旁白
 */
export default function ScriptCard({ scene }: ScriptCardProps) {
  return (
    <div className="rounded-card bg-white p-5 shadow-card">
      <div className="flex gap-4">
        {/* 分镜编号圆圈 */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
          {scene.number}
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          {/* 画面描述 */}
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-text-muted">
              <Film className="h-3.5 w-3.5" />
              画面描述
            </div>
            <p className="text-sm leading-relaxed text-text">{scene.visual}</p>
          </div>

          {/* 台词/旁白 */}
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-text-muted">
              <MessageSquare className="h-3.5 w-3.5" />
              台词/旁白
            </div>
            <p className="text-sm leading-relaxed text-text">{scene.dialogue}</p>
          </div>

          {/* 时长 */}
          {scene.duration && (
            <div className="flex items-center gap-1 text-xs text-text-muted">
              <Clock className="h-3 w-3" />
              {scene.duration}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
