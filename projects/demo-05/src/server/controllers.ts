import { Request, Response } from 'express';
import { environment } from '../environments/environment';
import { destroySession } from './middleware';
import { RegisterRequest, RegisterResponse } from '../app/features/auth/types/auth';

const externalAPI = environment.externalApiUrl;
const ABSOLUTE_SESSION_MS = 8 * 60 * 60 * 1000;

/**
 * Controller para el endpoint [POST] /api/auth/login
 *
 * @param req - La solicitud HTTP.
 * @param res - La respuesta HTTP.
 *
 * Separa rememberMe y lo guarda en la sesión
 * junto con los tokens de acceso y refresco
 * recibidos del API externo.
 */
export const loginController = (req: Request, res: Response) => {
  // Separa del body la propiedad rememberMe
  // y el resto de credenciales, validas para la API externa.

  const { rememberMe, ...credentials }: { rememberMe?: unknown; username?: string } =
    req.body ?? {};
  console.log(`Iniciando sesión para usuario: ${credentials.username}`);
  // Reenvío al API externo
  fetch(externalAPI + '/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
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
        req.session.rememberMe = rememberMe === true;
        req.session.absoluteExpiresAt = Date.now() + ABSOLUTE_SESSION_MS;
        req.session.accessToken = data.accessToken;
        req.session.refreshToken = data.refreshToken;
        res.json(data);
      });
    })
    .catch((error) => {
      console.error('Error fetching from external API:', error);
      res.status(500).json({ error: 'Internal server error' });
    });
};

/**
 * Controller para el endpoint [POST] /api/auth/logout.
 *
 * @param req - La solicitud HTTP.
 * @param res - La respuesta HTTP.
 *
 * Llama a destroySession() para destruir la sesión y
 * limpiar la cookie.
 */
export const logoutController = (req: Request, res: Response) => {
  console.log(`Cerrando sesión para usuario: ${req.session.userId}`);
  destroySession(req, res, () => {
    res.json({ message: 'Sesión cerrada correctamente.' });
  });
};

/**
 * Controller para varios endpoints.
 *  - [GET] /api/auth/me
 *  - [POST]  /api/auth/restore
 *
 *  @param req - La solicitud HTTP.
 *  @param res - La respuesta HTTP.
 *
 * Antes incluido en el primero de ellos
 *
 * Llama al API externo para obtener la información del usuario
 * usando el token de acceso guardado en la sesión.
 */
export const getProfileController = (req: Request, res: Response) => {
  console.log(`Consultando perfil para usuario: ${req.session.userId}`);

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
      res.json({ ...data, rememberMe: req.session.rememberMe === true });
    })
    .catch((error) => {
      console.error('Error fetching from external API:', error);
      res.status(500).json({ error: 'Internal server error' });
    });
};

export const registerController = (req: Request, res: Response) => {
  console.log(`Registrando usuario: ${req.body.email}`);
  // fetch(externalAPI + '/auth/register', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify(req.body),
  // })
  //   .then((response) => {
  //     if (!response.ok) {
  //       throw new Error(`External API responded with HTTP ${response.status}`);
  //     }
  //     return response.json();
  //   })
  //   .then((data) => {
  //     res.json(data);
  //   })

  // La API de DummyJSON no permite registrar usuarios
  // La opción de crearlos solo es válida si se accede con credenciales válidas
  const fetchUser = async (data: RegisterRequest): Promise<RegisterResponse> => {
    const result = {
      id: Date.now(),
      email: data.email,
      password: data.password,
      firstName: data.firstName,
      surname: data.surname,
      gender: data.gender,
      hasCourse: data.hasCourse,
      course: data.course,
      isOk: data.isOk,
      registerDate: new Date(),
    };

    return {
      error: '',
      info: result,
    };
  };

  fetchUser(req.body)
    .then((data) => {
      res.json(data);
    })
    .catch((error) => {
      console.error('Error registering user:', error);
      res.status(500).json({ error: 'Internal server error' });
    });
};

/**
 * Controller para el endpoint [GET] /api/products.
 *
 * @param req - La solicitud HTTP.
 * @param res - La respuesta HTTP.
 */
export const getProductsController = async (_req: Request, res: Response) => {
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
};
