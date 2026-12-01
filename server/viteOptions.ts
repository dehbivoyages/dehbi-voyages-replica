export const viteServerOptions = {
  middlewareMode: true,
  hmr: false,
  ws: false,
} as const;

export function removeViteClientScript(html: string) {
  return html.replace(/\s*<script\b[^>]*\bsrc=["']\/\@vite\/client(?:\?[^"']*)?["'][^>]*><\/script>/gi, '');
}
