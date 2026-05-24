import { describe, it, expect } from 'vitest';
import validateNodeTree from './validate';

describe('validateNodeTree', () => {
  it('validates a simple node', () => {
    const node = { id: 'n1', type: 'text', props: { text: 'hi' } };
    const { valid, errors } = validateNodeTree(node);
    expect(valid).toBe(true);
    expect(errors.length).toBe(0);
  });

  it('rejects missing id/type', () => {
    const node = { props: { text: 'x' } };
    const { valid, errors } = validateNodeTree(node as any);
    expect(valid).toBe(false);
    expect(errors.length).toBeGreaterThan(0);
  });
});
