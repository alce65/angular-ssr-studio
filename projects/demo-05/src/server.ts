import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import session from 'express-session';
import morgan from 'morgan';
import { join } from 'node:path';
import { environment } from './environments/environment';

declare module 'express-session' {
  interface SessionData {
    userId?: number;
    accessToken?: string;
    refreshToken?: string;
  }
}

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();
const externalAPI = environment.externalApiUrl;

app.use(morgan('dev'));
app.use(express.json());
app.use(
  session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: function (req) {
      const match = req.url.match(/^\/([^/]+)/);
      return {
        path: match ? '/' + match[1] : '/',
        httpOnly: true,
        sameSite: 'lax',
        secure: req.secure || false,
        maxAge: 60_000,
      };
    },
  }),
);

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
  console.log(`Iniciando sesión para usuario: ${req.body.username}`);
  // Reenvío al API externo
  fetch(externalAPI + '/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(req.body),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`External API responded with HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log('Response from external API for user:', data.username);
      req.session.regenerate((error: unknown) => {
        if (error) {
          res.status(500).json({ error: 'No se pudo crear la sesión.' });
          return;
        }

        req.session.userId = data.id;
        req.session.accessToken = data.accessToken;
        req.session.refreshToken = data.refreshToken;
        res.json(data);
      });
    })
    .catch((error) => {
      console.error('Error fetching from external API:', error);
      res.status(500).json({ error: 'Internal server error' });
    });
});

app.post('/api/auth/logout', (req, res) => {
  console.log(`Cerrando sesión para usuario: ${req.session.userId}`);
  req.session.destroy((error: unknown) => {
    if (error) {
      res.status(500).json({ error: 'No se pudo destruir la sesión.' });
      return;
    }
    res.clearCookie('connect.sid', {
      path: '/api',
      httpOnly: true,
      sameSite: 'lax',
      secure: req.secure,
    });
    res.json({ message: 'Sesión cerrada correctamente.' });
  });
});

app.get('/api/auth/me', (req, res) => {
  console.log(`Consultando perfil para usuario: ${req.session.userId}`);
  if (!req.session.userId) {
    res.status(401).json({ error: 'No autenticado.' });
    return;
  }

  fetch(`${externalAPI}/auth/me`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${req.session.accessToken}`,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`External API responded with HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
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
