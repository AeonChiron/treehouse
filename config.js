/* Where the app gets its AI.
   Inside Claude this file is ignored: the app uses Claude directly.
   On its own website, server/server.mjs serves its own version of this file with mode "server". */
window.GP_CONFIG = { mode: 'claude-app', endpoint: '/api/ai', providers: ['claude', 'openai', 'gemini'], default: 'claude' };
