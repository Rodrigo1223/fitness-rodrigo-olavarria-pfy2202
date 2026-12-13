let activeHandlers = [];
let initialHandlers = [];
const originalFetch = globalThis.fetch;

async function mockFetch(input, init = {}) {
  const req = input instanceof globalThis.Request ? input : new globalThis.Request(input, init);
  const urlObj = new URL(req.url, 'http://localhost');
  const pathname = urlObj.pathname;
  const method = req.method.toUpperCase();

  for (let i = activeHandlers.length - 1; i >= 0; i--) {
    const h = activeHandlers[i];
    if (h && h._path === pathname && h._method === method && typeof h._resolver === 'function') {
      return await h._resolver({ request: req, params: {}, cookies: {} });
    }
  }

  if (typeof originalFetch === 'function') {
    return originalFetch(input, init);
  }
  return new globalThis.Response(JSON.stringify({ message: 'Not found' }), { status: 404 });
}

export function setupServer(...handlers) {
  initialHandlers = [...handlers];
  activeHandlers = [...handlers];
  return {
    listen: () => {
      activeHandlers = [...initialHandlers];
      globalThis.fetch = mockFetch;
    },
    use: (...extra) => {
      activeHandlers = [...activeHandlers, ...extra];
    },
    resetHandlers: () => {
      activeHandlers = [...initialHandlers];
    },
    close: () => {
      if (originalFetch) {
        globalThis.fetch = originalFetch;
      }
    },
  };
}