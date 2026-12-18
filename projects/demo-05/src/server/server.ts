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
import { refreshSession, requireActiveSession, requireRememberedSession } from './middleware';
import {
  getProductsController,
  getProfileController,
  loginController,
  logoutController,
  registerController,
} from './controllers';

declare module 'express-session' {
  interface SessionData {
    userId?: number;
    rememberMe?: boolean;
    absoluteExpiresAt?: number;
    accessToken?: string;
    refreshToken?: string;
  }
}

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(morgan('dev'));
app.use(express.json());
app.use(
  session({
    secret: 'your-secret-key',
    resave: false,
    rolling: true,
    saveUninitialized: false,
    cookie: function (req) {
      const match = req.url.match(/^\/([^/]+)/);
      return {
        path: match ? '/' + match[1] : '/',
        httpOnly: true,
        sameSite: 'lax',
        secure: req.secure || false,
        maxAge: 10 * 60 * 1000, // Define la duración de la sesión en mili segundos (10 minutos)
        // Tiene sentido que sea mayor que el tiempo de expiración del token de acceso,
        // para que el token pueda ser renovado antes de que la sesión expire.
        // Valor realista entre 15 y 30 minutos.
      };
    },
  }),
);

/**
 * Express Rest API endpoints
 */

/**
 * Endpoint para obtener la lista de productos.
 */
app.get('/api/products', getProductsController);

/**
 * Endpoint para crear la sesión del usuario.
 */
app.post('/api/auth/login', loginController);

/**
 * Endpoint para destruir la sesión del usuario.
 */
app.post('/api/auth/logout', logoutController);

/**
 * Endpoints para obtener información del usuario.
 * [MODIFICADO]: Extraído como controller
 *
 * Utiliza los middlewares
 *  - requireActiveSession y
 *  - refreshSession
 * para validar la sesión y renovar el token de acceso si es necesario.
 */

app.get('/api/auth/me', requireActiveSession, refreshSession, getProfileController);

/**
 * Endpoint para restaurar la sesión del usuario.
 * [NUEVO]: Extraído
 *
 * Se utiliza los middlewares
 *  - requireActiveSession,
 *  - requireRememberedSession [NUEVO]
 *  - refreshSession
 * para validar la sesión, verificar si es recordada y renovar el token de acceso si es necesario.
 */
app.post(
  '/api/auth/restore',
  requireActiveSession,
  requireRememberedSession,
  refreshSession,
  getProfileController,
);

app.post('/api/auth/register', registerController)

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
