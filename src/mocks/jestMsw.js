const makeHandler = (method) => (path, resolver) => ({
  _method: method,
  _path: path,
  _resolver: resolver,
});

export const http = {
  get: makeHandler('GET'),
  post: makeHandler('POST'),
  put: makeHandler('PUT'),
  delete: makeHandler('DELETE'),
  patch: makeHandler('PATCH'),
};

export const HttpResponse = {
  json: (data, init = {}) =>
    new globalThis.Response(JSON.stringify(data), {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
    }),
};