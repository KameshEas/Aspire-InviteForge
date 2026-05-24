'use client'
import React, { useState } from "react";
import RenderNode from "../../core/renderer/RenderNode";
import { Button, Card } from '../../design-system';

export default function DemoClient({ initialTree }: { initialTree: any }) {
  const [tree, setTree] = useState<any>(initialTree);
  const [projects, setProjects] = useState<any[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  async function loadProjects() {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage(`Error: ${err}`);
    }
  }

  async function saveSample() {
    setMessage("Saving...");
    try {
      const res = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(tree) });
      const data = await res.json();
      if (res.ok) setMessage(`Saved id=${data.id}`);
      else setMessage(`Error: ${JSON.stringify(data)}`);
    } catch (err) {
      setMessage(`Error: ${err}`);
    }
  }

  async function loadProject(id: string) {
    try {
      const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (res.ok) setTree(data);
    } catch (err) {
      setMessage(`Error: ${err}`);
    }
  }

  return (
    <div>
      <div className="ds-actions">
        <Button onClick={loadProjects}>Load Projects</Button>
        <Button variant="primary" onClick={saveSample}>Save Current</Button>
        {message && <span className="ds-text--muted">{message}</span>}
      </div>

      <div className="ds-root">
        <div className="ds-fill">
          <Card>
            <RenderNode node={tree} />
          </Card>
        </div>

        <aside className="ds-sidebar">
          <div className="ds-heading">Saved Projects</div>
          <ul>
            {projects.map((p) => (
              <li key={p.id} className="ds-list-item">
                <Button onClick={() => loadProject(p.id)}>Load</Button>
                {p.id}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
