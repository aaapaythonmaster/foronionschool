import OnionIcon from "./OnionIcon";

/**
 * 顶部导航栏
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-6">
        <OnionIcon />
        <h1 className="text-base font-bold text-gray-900">
          洋葱学园·脚本生成器
        </h1>
      </div>
    </header>
  );
}
