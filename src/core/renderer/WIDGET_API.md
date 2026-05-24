# Widget API On-Ramps

This document describes the minimal node shape and how to add new widget types to the renderer.

Node shape (JSON):

```json
{
  "id": "node_1",
  "type": "text",
  "props": { "text": "Hello" },
  "style": { "fontSize": "20px" },
  "children": []
}
```

To add a new widget:

1. Edit `src/core/renderer/RenderNode.tsx`.
2. Add a new entry to `ComponentMap` with the `type` key.
3. The component receives `props`, `style`, and `children`.
4. Keep styles sanitized using `safeStyle()` and avoid executing arbitrary JS.

Recommended prop patterns:
- `props.src` for image/video sources
- `props.text` for textual content
- `props.href` for links
- `props.label` for buttons

Security: never allow `props.onClick` to contain code from untrusted sources.
