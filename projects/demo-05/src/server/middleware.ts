import { Request, Response, NextFunction } from 'express';
import { environment } from '../environments/environment';

const externalAPI = environment.externalApiUrl;

/**
 * Destruye la sesión actual.
 *
 * @param req
 * @param res
 * @param onSuccess
 *
 * Nueva función helper, antes en requireActiveSession
 */
export function destroySession(req: Request, res: Response, onSuccess: () => void) {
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
    onSuccess();
  });
}

/**
 * Middleware para requerir sesión activa.
 *
 * Si no hay sesión activa, devuelve 401.
 * Si la sesión ha caducado, destruye la sesión y devuelve 401.
 *  Para eso llama a destroySession(). Antes repetía el código
 * Si la sesión es válida, llama a next().
 */
export const requireActiveSession = (req: Request, res: Response, next: NextFunction) => {
  const { userId, absoluteExpiresAt } = req.session;
  if (!userId) {
    res.status(401).json({ error: 'No autenticado.' });
    return;
  }

  if (absoluteExpiresAt !== undefined && Date.now() < absoluteExpiresAt) {
    next();
    return;
  }

  destroySession(req, res, () => {
    res.status(401).json({ error: 'Tu sesión ha caducado. Inicia sesión de nuevo.' });
  });
};

/**
 * Middleware para requerir sesión recordada.
 * [NUEVO]
 *
 * Si la sesión es recordada, llama a next().
 * Si no hay que recordar la sesión, la destruye y devuelve 401.
 *  Para eso llama a destroySession().
 */
export const requireRememberedSession = (req: Request, res: Response, next: NextFunction) => {
  if (req.session.rememberMe === true) {
    next();
    return;
  }

  destroySession(req, res, () => {
    res.status(401).json({ error: 'Vuelve a iniciar sesión.' });
  });
};

/**
 * Devuelve la fecha de expiración del token de acceso en milisegundos desde epoch.
 * Si el token no es válido, devuelve undefined.
 *  Para eso decodifica el payload del JWT y lee la propiedad exp.
 *  La propiedad exp está en segundos desde epoch, hay que multiplicar por 1000 para convertir a milisegundos.
 */
function getAccessTokenExpiration(token: string): number | undefined {
  const [, payload] = token.split('.');
  if (!payload) {
    return undefined;
  }

  try {
    const claims: unknown = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (
      typeof claims === 'object' &&
      claims !== null &&
      'exp' in claims &&
      typeof claims.exp === 'number' &&
      Number.isFinite(claims.exp)
    ) {
      return claims.exp * 1_000;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

/**
 * Middleware para renovar el token de acceso si está a punto de expirar.
 *
 * @param req
 * @param res
 * @param next
 * @returns
 *
 * Si no hay sesión activa, llama a next().
 * Si el token de acceso está a punto de expirar (menos de 30 segundos), intenta renovarlo.
 * Si la renovación falla, devuelve 401.
 * Si la renovación es exitosa, actualiza los tokens en la sesión y llama a next().
 */
export const refreshSession = async (req: Request, res: Response, next: NextFunction) => {
  const { userId, accessToken, refreshToken } = req.session;
  console.log('Verificando sesión para usuario:', userId);
  if (!userId) {
    next();
    return;
  }

  const expiresAt = accessToken ? getAccessTokenExpiration(accessToken) : undefined;
  if (expiresAt !== undefined && expiresAt > Date.now() + 30_000) {
    next();
    return;
  }

  if (!refreshToken) {
    res.status(401).json({ error: 'Vuelve a iniciar sesión.' });
    return;
  }

  try {
    console.log('Renovando token de DummyJSON para usuario:', userId);
    const response = await fetch(`${externalAPI}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken, expiresInMins: 5 }),
    });

    if ([400, 401, 403].includes(response.status)) {
      res.status(401).json({ error: 'Vuelve a iniciar sesión.' });
      return;
    }
    if (!response.ok) {
      throw new Error(`DummyJSON respondió con HTTP ${response.status}`);
    }

    const tokens: unknown = await response.json();
    if (
      typeof tokens !== 'object' ||
      tokens === null ||
      !('accessToken' in tokens) ||
      typeof tokens.accessToken !== 'string' ||
      !tokens.accessToken ||
      !('refreshToken' in tokens) ||
      typeof tokens.refreshToken !== 'string' ||
      !tokens.refreshToken
    ) {
      throw new Error('DummyJSON no devolvió los tokens de renovación.');
    }

    req.session.accessToken = tokens.accessToken;
    req.session.refreshToken = tokens.refreshToken;
  } catch (error) {
    console.error('Error al renovar el token de DummyJSON:', error);
    res.status(502).json({ error: 'No se pudo renovar el token de acceso.' });
    return;
  }

  next();
};
