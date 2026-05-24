'use client'
import React, { useEffect } from 'react';
import Canvas from '../../builder/Canvas';
import Inspector from '../../builder/Inspector';
import { useBuilderStore } from '../../builder/store';
import { Button } from '../../design-system';

export default function BuilderClient({ initialTree }: { initialTree: any }) {
  const setTree = useBuilderStore((s) => s.setTree);

  useEffect(() => {
    setTree(initialTree);
  }, [setTree, initialTree]);

  return (
    <>
      <div className="ds-canvas">
          <div className="ds-toolbar">
            <div className="title ds-heading">Builder</div>
            <Button variant="primary" onClick={() => alert('Add node')}>Add Node</Button>
          </div>
          <Canvas />
      </div>
        <aside className="ds-sidebar--wide">
          <div className="ds-card ds-full-height">
            <Inspector />
          </div>
        </aside>
    </>
  );
}
