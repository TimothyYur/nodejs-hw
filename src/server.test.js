import test from 'node:test';
import assert from 'node:assert/strict';
import { app } from './server.js';

async function startTestServer() {
  const server = app.listen(0);

  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });

  return server;
}

test('GET /notes returns the expected message', async () => {
  const server = await startTestServer();

  try {
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    const response = await fetch(`http://127.0.0.1:${port}/notes`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { message: 'Retrieved all notes' });
  } finally {
    server.close();
  }
});

test('GET /notes/:noteId returns the note id in the message', async () => {
  const server = await startTestServer();

  try {
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    const response = await fetch(`http://127.0.0.1:${port}/notes/42`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      message: 'Retrieved note with ID: 42',
    });
  } finally {
    server.close();
  }
});

test('GET /test-error returns a 500 error payload', async () => {
  const server = await startTestServer();

  try {
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;
    const response = await fetch(`http://127.0.0.1:${port}/test-error`);

    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), {
      message: 'Simulated server error',
    });
  } finally {
    server.close();
  }
});
