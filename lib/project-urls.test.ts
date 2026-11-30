import { describe, expect, it } from 'vitest';
import { getProjectUrlLabel, getValidProjectUrls, isValidProjectUrl } from '@/lib/project-urls';

describe('isValidProjectUrl', () => {
  it('accepts http and https links', () => {
    expect(isValidProjectUrl('https://example.com')).toBe(true);
    expect(isValidProjectUrl('http://example.com/app')).toBe(true);
  });

  it.each(['javascript:alert(1)', 'data:text/html,hi', 'ftp://example.com', 'example.com', ''])(
    'rejects %s',
    (value) => {
      expect(isValidProjectUrl(value)).toBe(false);
    },
  );
});

describe('getValidProjectUrls', () => {
  it('treats null, undefined and an empty list as no projects', () => {
    expect(getValidProjectUrls(null)).toEqual([]);
    expect(getValidProjectUrls(undefined)).toEqual([]);
    expect(getValidProjectUrls([])).toEqual([]);
  });

  it('keeps only valid links and trims them', () => {
    expect(getValidProjectUrls([' https://a.com ', 'nope', 'javascript:x', 'https://b.com/x'])).toEqual([
      'https://a.com',
      'https://b.com/x',
    ]);
  });
});

describe('getProjectUrlLabel', () => {
  it('shows host and path without www and trailing slash', () => {
    expect(getProjectUrlLabel('https://www.example.com/')).toBe('example.com');
    expect(getProjectUrlLabel('https://github.com/example/pixel-ui/')).toBe('github.com/example/pixel-ui');
  });
});
