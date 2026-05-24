import React from "react";
import BuilderClient from "./BuilderClient";
import sample from "../../core/sample/sampleProject.json";

export const metadata = { title: "InviteForge Builder" };

export default function BuilderPage() {
  // Server component - render interactive builder client
  return (
    <main className="ds-root">
      <BuilderClient initialTree={sample as any} />
    </main>
  );
}
