/**
 * 洋葱学园 IP 图标 — CSS 绘制的蓝色圆形 + 两个白色眼睛
 */
export default function OnionIcon() {
  return (
    <div className="relative h-9 w-9 shrink-0">
      {/* 洋葱头主体 */}
      <div className="absolute inset-0 rounded-full bg-primary shadow-sm">
        {/* 左眼 */}
        <div className="absolute left-[22%] top-[30%] h-2.5 w-2.5 rounded-full bg-white" />
        {/* 右眼 */}
        <div className="absolute right-[22%] top-[30%] h-2.5 w-2.5 rounded-full bg-white" />
        {/* 嘴巴（可选小弧线效果） */}
        <div className="absolute bottom-[28%] left-1/2 h-1 w-3 -translate-x-1/2 rounded-full bg-white/80" />
      </div>
    </div>
  );
}
