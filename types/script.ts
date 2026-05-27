/** 脚本生成器相关类型定义 */

/** 目标受众选项 */
export type Audience = "小学" | "初中" | "高中";

/** 视频风格选项 */
export type VideoStyle = "幽默搞笑" | "严谨科普" | "情感励志";

/** 视频时长选项 */
export type Duration = "60秒" | "90秒" | "3分钟";

/** 生成脚本请求参数 */
export interface GenerateRequest {
  topic: string;
  audience: Audience;
  style: VideoStyle;
  duration: Duration;
}

/** 单个分镜数据结构 */
export interface Scene {
  number: number;
  visual: string;
  dialogue: string;
  duration: string;
}

/** 解析后的完整脚本结构 */
export interface ParsedScript {
  title: string;
  coverText: string;
  estimatedDuration: string;
  scenes: Scene[];
  notes: string;
}

/** 页面生成状态 */
export type GenerateStatus = "idle" | "loading" | "streaming" | "done" | "error";
