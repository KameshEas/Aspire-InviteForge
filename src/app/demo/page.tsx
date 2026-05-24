import React from "react";
import RenderNode from "../../core/renderer/RenderNode";
import sample from "../../core/sample/sampleProject.json";

export const metadata = {
  title: "InviteForge Demo"
};

export default function DemoPage() {
  // sample is typed as unknown when importing json; cast for simplicity
  const tree = sample as any;

  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 12 }}>InviteForge — Renderer Demo</h1>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 16 }}>
        <RenderNode node={tree} />
      </div>
    </main>
  );
}
