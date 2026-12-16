import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { environment } from './environments/environment';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();
const externalAPI = environment.externalApiUrl;

app.use(express.json());
// app.use(express.session({ secret: 'your-secret-key', resave:)

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 */

app.get('/api/products', async (_req, res) => {
  try {
    console.log('Consultando productos en DummyJSON...');
    const response = await fetch(`${externalAPI}/products`);
    if (!response.ok) {
      throw new Error(`DummyJSON respondió con HTTP ${response.status}`);
    }
    res.json(await response.json());
  } catch (error) {
    console.error('Error al consultar los productos en DummyJSON:', error);
    res.status(502).json({ error: 'No se pudieron cargar los productos.' });
  }
});

app.post('/api/auth/login', (req, res) => {
  // Handle API request
  console.log(`API request received: ${req.method} ${req.originalUrl}`);
  console.log('Request body:', req.body);
  // Reenvío al API externo
  fetch(externalAPI + '/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(req.body),
  })
    .then((response) => {
      if(!response.ok) {
        throw new Error(`External API responded with HTTP ${response.status}`);
      }
      return response.json()})
    .then((data) => {
      console.log('Response from external API:', data);
      res.json(data);
    })
    .catch((error) => {
      console.error('Error fetching from external API:', error);
      res.status(500).json({ error: 'Internal server error' });
    });
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
