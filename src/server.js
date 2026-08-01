// src/server.js
import express from 'express';
import cors from 'cors';
import pino from 'pino-http';
import { pathToFileURL } from 'node:url';
import 'dotenv/config';

export const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(
  pino({
    level: process.env.LOG_LEVEL ?? 'info',
    transport:
      process.env.NODE_ENV === 'production'
        ? undefined
        : {
            target: 'pino-pretty',
            options: {
              colorize: true,
              translateTime: 'HH:MM:ss',
              ignore: 'pid,hostname',
              messageFormat:
                '{req.method} {req.url} {res.statusCode} - {responseTime}ms',
              hideObject: true,
            },
          },
  }),
);

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Hello, World!' });
});

app.get('/notes', (req, res) => {
  res.status(200).json({ message: 'Retrieved all notes' });
});

app.get('/notes/:noteId', (req, res) => {
  res.status(200).json({
    message: `Retrieved note with ID: ${req.params.noteId}`,
  });
});

app.get('/test-error', () => {
  throw new Error('Simulated server error');
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({
    message: err.message || 'Something went wrong',
  });
});

export function startServer(port = PORT) {
  return app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

const isMainModule =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule && process.env.NODE_ENV !== 'test') {
  startServer(PORT);
}

export default app;
