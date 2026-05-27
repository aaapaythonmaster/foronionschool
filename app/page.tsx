"use client";

import Header from "@/components/Header";
import InputPanel from "@/components/InputPanel";
import OutputArea from "@/components/OutputArea";
import type {
  Audience,
  Duration,
  GenerateStatus,
  VideoStyle,
} from "@/types/script";
import { useCallback, useState } from "react";

export default function HomePage() {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState<Audience>("初中");
  const [style, setStyle] = useState<VideoStyle>("幽默搞笑");
  const [duration, setDuration] = useState<Duration>("90秒");
  const [status, setStatus] = useState<GenerateStatus>("idle");
  const [streamedText, setStreamedText] = useState("");

  const isLoading = status === "loading" || status === "streaming";

  /** 调用 API 并流式接收响应 */
  const generateScript = useCallback(async () => {
    if (!topic.trim()) return;

    setStatus("loading");
    setStreamedText("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, audience, style, duration }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        setStreamedText(errorData.error || "生成失败，请稍后重试");
        setStatus("error");
        return;
      }

      if (!response.body) {
        setStreamedText("响应体为空");
        setStatus("error");
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";
      let receivedFirstChunk = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;

        if (!receivedFirstChunk) {
          receivedFirstChunk = true;
          setStatus("streaming");
        }

        setStreamedText(accumulated);
      }

      setStatus("done");
    } catch (err) {
      const message = err instanceof Error ? err.message : "网络错误";
      setStreamedText(message);
      setStatus("error");
    }
  }, [topic, audience, style, duration]);

  return (
    <div className="min-h-screen bg-page">
      <Header />

      <main className="mx-auto flex max-w-7xl gap-6 p-6">
        <InputPanel
          topic={topic}
          audience={audience}
          style={style}
          duration={duration}
          isLoading={isLoading}
          onTopicChange={setTopic}
          onAudienceChange={setAudience}
          onStyleChange={setStyle}
          onDurationChange={setDuration}
          onGenerate={generateScript}
        />

        <OutputArea
          status={status}
          streamedText={streamedText}
          onRegenerate={generateScript}
        />
      </main>
    </div>
  );
}
