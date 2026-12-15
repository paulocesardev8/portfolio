import { describe, expect, it } from 'vitest';
import { dynamicParams, generateStaticParams } from './[slug]/page';

describe('project page params', () => {
  it('builds 5 projects × 3 locales and nothing else', () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(15);
    expect(params).toContainEqual({ locale: 'es', slug: 'guides-members-app' });
    expect(dynamicParams).toBe(false);
  });
});
