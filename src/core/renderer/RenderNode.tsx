import React from "react";
import Image from "next/image";

export type NodeType = {
  id: string;
  type: string;
  props?: Record<string, any>;
  style?: Record<string, any>;
  animation?: Record<string, any>;
  children?: NodeType[];
};

const ComponentMap: Record<string, React.FC<any>> = {
  container: ({ children, style }: any) => (
    <div style={{ display: "block", ...style }}>{children}</div>
  ),
  stack: ({ children, style }: any) => (
    <div style={{ display: "flex", flexDirection: "column", ...style }}>{children}</div>
  ),
  row: ({ children, style }: any) => (
    <div style={{ display: "flex", flexDirection: "row", ...style }}>{children}</div>
  ),
  text: ({ props, style }: any) => (
    <div style={{ whiteSpace: "pre-wrap", ...style }}>{props?.text}</div>
  ),
  image: ({ props, style }: any) => (
    // Use next/image when possible; fallback to img
    props?.src ? (
      // Next Image requires width/height; render plain img for simplicity
      // eslint-disable-next-line @next/next/no-img-element
      <img src={props.src} alt={props.alt || ""} style={{ maxWidth: "100%", ...style }} />
    ) : null
  ),
};

export const RenderNode: React.FC<{ node: NodeType }> = ({ node }) => {
  if (!node) return null;

  const { type, props = {}, style = {}, children = [] } = node;
  const Component = ComponentMap[type] || ComponentMap["container"];

  return (
    <Component props={props} style={style}>
      {children.map((child) => (
        <RenderNode key={child.id} node={child} />
      ))}
    </Component>
  );
};

export default RenderNode;
