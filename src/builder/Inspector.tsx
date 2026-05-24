import React from 'react';
import { useBuilderStore } from './store';

export default function Inspector() {
  const selectedId = useBuilderStore((s) => s.selectedId);
  const tree = useBuilderStore((s) => s.tree);
  const updateNodeProps = useBuilderStore((s) => s.updateNodeProps);

  if (!tree) return <div className="ds-text--muted">No project loaded</div>;
  if (!selectedId) return <div className="ds-text--muted">Select a node to inspect</div>;

  function find(node: any, id: string): any | null {
    if (node.id === id) return node;
    if (!node.children) return null;
    for (const c of node.children) {
      const res = find(c, id);
      if (res) return res;
    }
    return null;
  }

  const node = find(tree, selectedId);
  if (!node) return <div className="ds-text--muted">Selected node not found</div>;

  const updateText = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeProps(node.id, { text: e.target.value });
  };

  return (
    <div className="ds-card">
      <div className="ds-heading">Inspector</div>
      <div><strong>id:</strong> {node.id}</div>
      <div className="ds-stack-gap">
        <label>Text</label>
        <input className="ds-input" value={node.props?.text || ''} onChange={updateText} />
      </div>
      <div className="ds-stack-gap">
        <label>Style (json)</label>
        <textarea className="ds-textarea" value={JSON.stringify(node.style || {}, null, 2)} readOnly />
      </div>
    </div>
  );
}
