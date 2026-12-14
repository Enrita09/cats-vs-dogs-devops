const { test } = require('node:test');
const assert = require('node:assert');
const app = require('./server');

test('Cats vs Dogs application returns HTTP 200', async () => {
  const server = app.listen(0);

  try {
    const port = server.address().port;
    const response = await fetch(`http://localhost:${port}/health`);

    assert.strictEqual(response.status, 200);

    const data = await response.json();
    assert.strictEqual(data.status, 'healthy');
  } finally {
    server.close();
  }
});
