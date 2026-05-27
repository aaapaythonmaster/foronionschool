import { Clapperboard } from "lucide-react";

/**
 * 空状态插图
 */
export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* 插图区域 */}
      <div className="relative mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-primary-light">
        <Clapperboard className="h-14 w-14 text-primary/60" />
        {/* 装饰圆点 */}
        <div className="absolute -right-1 top-4 h-3 w-3 rounded-full bg-primary/30" />
        <div className="absolute -left-2 bottom-6 h-2 w-2 rounded-full bg-primary/20" />
        <div className="absolute right-2 bottom-2 h-2.5 w-2.5 rounded-full bg-primary/40" />
      </div>
      <p className="text-base font-medium text-text-muted">
        输入知识点，一键生成爆款脚本
      </p>
    </div>
  );
}
