import React from "react";

export type NodeType = {
  id: string;
  type: string;
  props?: Record<string, any>;
  style?: Record<string, any>;
  animation?: Record<string, any>;
  children?: NodeType[];
};

export function safeStyle(style: Record<string, any> | undefined) {
  if (!style) return {};
  // Basic pass-through; filter out unsafe values if needed later
  return Object.keys(style).reduce((acc: any, key) => {
    acc[key as any] = style[key];
    return acc;
  }, {});
}

export const ComponentMap: Record<string, React.FC<any>> = {
  container: ({ children, style }: any) => (
    <div style={{ display: "block", ...safeStyle(style) }}>{children}</div>
  ),
  stack: ({ children, style, props }: any) => (
    <div
      style={{
        display: "flex",
        flexDirection: props?.direction === "row" ? "row" : "column",
        gap: props?.gap ?? style?.gap,
        ...safeStyle(style),
      }}
    >
      {children}
    </div>
  ),
  row: ({ children, style }: any) => (
    <div style={{ display: "flex", flexDirection: "row", ...safeStyle(style) }}>{children}</div>
  ),
  text: ({ props, style }: any) => (
    <div style={{ whiteSpace: "pre-wrap", ...safeStyle(style) }}>{props?.text}</div>
  ),
  image: ({ props, style }: any) => (
    props?.src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={props.src} alt={props.alt || ""} style={{ maxWidth: "100%", ...safeStyle(style) }} />
    ) : null
  ),
  button: ({ props, style }: any) => (
    <button className="ds-button ds-button--ghost" style={{ ...safeStyle(style) }} onClick={props?.onClick}>{props?.label}</button>
  ),
  link: ({ props, style, children }: any) => (
    <a href={props?.href || "#"} className="ds-link" style={{ ...safeStyle(style) }}>{children || props?.text}</a>
  ),
  spacer: ({ props }: any) => <div style={{ width: props?.width || "100%", height: props?.height || 8 }} />,
  video: ({ props, style }: any) => (
    props?.src ? (
      <video src={props.src} controls style={{ maxWidth: "100%", ...safeStyle(style) }} />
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
