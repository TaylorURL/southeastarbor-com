/* global process */
// Never cached: a cached answer would report a build that is no longer served.
// Runs on the host under Node, so `process` is declared for the browser-set linter.
export default function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store, max-age=0');
  response.status(200).json({ build: process.env.VERCEL_GIT_COMMIT_SHA || 'dev' });
}
