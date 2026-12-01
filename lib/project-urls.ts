// Dozvoljeni su samo http(s) linkovi, da u href ne dospe npr. javascript: ili data:
export function isValidProjectUrl(value: string): boolean {
  try {
    const { protocol, hostname } = new URL(value.trim());
    return (protocol === 'https:' || protocol === 'http:') && hostname.length > 0;
  } catch {
    return false;
  }
}

// null, prazna lista i neispravni linkovi znače da nema projekata
export function getValidProjectUrls(urls: string[] | null | undefined): string[] {
  return (urls ?? []).map((url) => url.trim()).filter(isValidProjectUrl);
}

// Kratak naziv za prikaz, npr. "github.com/example/pixel-ui"
export function getProjectUrlLabel(value: string): string {
  const { hostname, pathname } = new URL(value);
  const path = pathname === '/' ? '' : pathname.replace(/\/$/, '');
  return `${hostname.replace(/^www\./, '')}${path}`;
}
