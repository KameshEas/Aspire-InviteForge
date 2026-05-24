import React from 'react';
import { useBuilderStore } from './store';
import RenderNode from '../core/renderer/RenderNode';

function ClickableNode({ node }: { node: any }) {
  const selectNode = useBuilderStore((s) => s.selectNode);
  const selectedId = useBuilderStore((s) => s.selectedId);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectNode(node.id);
  };

  const isSelected = selectedId === node.id;

  return (
    <div onClick={handleClick} style={{ position: 'relative' }}>
      <div className={isSelected ? 'ds-selected' : undefined}>
        <RenderNode node={node} />
      </div>
      {node.children && node.children.map((c: any) => (
        <ClickableNode key={c.id} node={c} />
      ))}
    </div>
  );
}

export default function Canvas() {
  const tree = useBuilderStore((s) => s.tree);

  if (!tree) return <div>No project loaded</div>;

  return (
    <div className="ds-surface" style={{ minHeight: 400 }}>
      <ClickableNode node={tree} />
    </div>
  );
}
