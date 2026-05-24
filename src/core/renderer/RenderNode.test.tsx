import { describe, it, expect } from 'vitest';
import { safeStyle, ComponentMap } from './RenderNode';

describe('RenderNode helpers', () => {
  it('safeStyle returns empty for undefined and copies keys', () => {
    expect(safeStyle(undefined)).toEqual({});
    const s = { color: 'red', fontSize: '12px' };
    expect(safeStyle(s)).toEqual(s);
  });

  it('ComponentMap contains basic widget types', () => {
    expect(ComponentMap).toHaveProperty('container');
    expect(ComponentMap).toHaveProperty('text');
    expect(ComponentMap).toHaveProperty('image');
    expect(ComponentMap).toHaveProperty('button');
  });
});
