import React from "react";
import DemoClient from "./DemoClient";
import sample from "../../core/sample/sampleProject.json";

export const metadata = {
  title: "InviteForge Demo"
};

export default function DemoPage() {
  // Server component: render the client-only interactive demo
  return (
    <main className="ds-root">
      <h1 className="ds-page-title ds-heading">InviteForge — Renderer Demo</h1>
      <DemoClient initialTree={sample as any} />
    </main>
  );
}
