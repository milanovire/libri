const pageTitles: Record<string, string> = {
  '/': 'Home',
  '/about': 'About Libri',
};

export function getPageTitle(pathname: string): string {
  return pageTitles[pathname] ?? 'Home';
}
