# Auth & SSR

En este proyecto se añade SSR desde su creación.
Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

```shell
ng g app demo-05 --style css --ssr -t -s -p alc
```

Se añade un fichero demo-05.md con la información del proyecto demo-05 

Se añade un nuevo commit con el mensaje '[demo-05] Add initial project'

```shell
git add .
git commit -m "[demo-05] Add initial project"
```

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.
Se hace la copia desde el explorer y se sobrescriben los ficheros, conservando los nuevos en el proyecto demo-05 (ssr).

Se sustituye 'demo 03' por 'demo 05' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-05] Add src from demo-03'

```shell
git add .
git commit -m "[demo-05] Add src from demo-03"
```

## Paginas y navegación

- Componentes de design system ya usados en otros proyectos: Card y Separator
  - Subida a Git/GitHub con el commit '[demo-05] Add design system components'
- Componente User con diferentes iconos añadido en Header 
  - Subida a Git/GitHub con el commit '[demo-05] Update layout: add User component to Header'
- Paginas de usuarios (Login, Register, Profile) y sus componentes
  - Subida a Git/GitHub con el commit '[demo-05] Add user pages and components'
- Rutas de navegación de las páginas
  - Subida a Git/GitHub con el commit '[demo-05] Add navigation routes for user pages'
- Crear environments de nuestra app
  - Subida a Git/GitHub con el commit '[demo-05] Add environment files'
  - Reinicio de ng serve para aplicar los cambios de environment

## API de Autenticación

- Se usa para hacer pruebas el API de autenticación de dummyjson.com

  - login de usuario: `[POST] https://dummyjson.com/auth/login`
  - get authenticated user: `[GET] https://dummyjson.com/auth/me`
  - refresh auth session: `[POST] https://dummyjson.com/auth/refresh`
  - register user: `[POST] https://dummyjson.com/users/add` (simulado, no se modifica la DB)

## Proceso de autenticación
  
### Interfaces

- Crear interfaces (DTOs) dependiendo del backend: LoginAPIRequest, LoginAPIResponse, RegisterAPIRequest, RegisterAPIResponse

```ts
interface LoginAPIRequest {
  username: string; // 'emilys',
  password: string; // 'emilyspass',
  expiresInMins?: number; // optional, defaults to 60
}

interface LoginAPIResponse {
  id: number;
  username: string; // "emilys",
  email: string; // "emily.johnson@x.dummyjson.com",
  firstName: string; // "Emily",
  lastName: string; // "Johnson",
  gender: string; // "female",
  image: string; // "https://dummyjson.com/icon/emilys/128",
  accessToken: string; // JWT accessToken (for backward compatibility) in response and cookies
  refreshToken: string; // JWT refreshToken (for backward compatibility) in response and cookies
}

interface RegisterAPIRequest {
  username: string; // 'emilys',
  password: string; // 'emilyspass',
  email: string; // 'emily.johnson@x.dummyjson.com',
  firstName: string; // 'Emily',
  lastName: string; // 'Johnson',
  gender: string; // 'female',
  image?: string; // 'https://dummyjson.com/icon/emilys/128',
}

interface RegisterAPIResponse {
  id: number;
  username: string; // 'emilys',
  email: string; // 'emily.johnson@x.dummyjson.com',
  firstName: string; // 'Emily',
  lastName: string; // 'Johnson',
  gender: string; // 'female',
  image: string; // 'https://dummyjson.com/icon/emilys/128',
}
```

- Opcionalmente crear los interfaces propios del front-end: LoginRequest, LoginResponse, RegisterRequest, RegisterResponse

### Servicios Repositorio y store de usuario

- Crear **servicio repositorio de autenticación**, con el método login

  Opcionalmente actuará com mapper de LoginAPIResponse a LoginResponse
  Si loginResponse incluye la información del error, se capturara en este punto para manejarlo.

  Dos posibles versiones del método login: una que devuelve un observable y otra que devuelve un recurso HTTP.

  Subida a Git/GitHub con el commit '[demo-05] Add authentication types and repository'

- Crear **store de usuario**

  Define tres signals: userState, isLoading, error
  Las expone como readonly para que no puedan ser modificadas directamente desde fuera del store.

  El método login actualiza estas signals según el resultado de la operación de login. Tenemos la s versiones login y loginResource, que utilizan los respectivos métodos del repositorio.

  El método logout limpia las signals y redirige al usuario a la página de inicio. No hay interacción con el backend porque en aquel no se guarda información de sesión que haya que errar.

 
  Subida a Git/GitHub con el commit '[demo-05] Add user store'

### Componentes de formulario para login

- Para su uso en los formularios se crea una serie de componentes en el design system: Input, Checkbox, RadioButtons y Select. Además de un componente menú.

  Subida a Git/GitHub con el commit '[demo-05] Add design system components'

- Implementar login de usuario: componente LoginForm, utilizando Input, Checkbox, y el store de usuario.
  Se añaden algunos ajustes en los servicios auth-repo y auth-store para soportar el flujo de login con y sin errores.

  Subida a Git/GitHub con el commit '[demo-05] Implement user login'

  Se incorpora el uso del store en LoginPage y User, para mostrar distintos iconos de usuario  y gestionar el estado de autenticación, incluyendo el logout.

  Subida a Git/GitHub con el commit '[demo-05] Use store in logout management'

- Mejoras de detalle
  - Mejorar la experiencia de usuario en el header al mostrar el nombre del usuario autenticado
  - Añadir un botón reset en el login y el correspondiente método en el store de usuario

  Subida a Git/GitHub con el commit '[demo-05] Improve user experience and add reset button'

### Interceptor y gestión de errores de autenticación

- Crear interceptor http: agrega credenciales (cookie) en todas las solicitudes que lo necesitan
  
  ```shell
  ng g interceptor core/interceptors/auth --project demo-05
  ```

  En las requests se añaden credenciales a todos las llamadas a la API 

  En las responses se comprueba si hay un error de autenticación (401) y en ese caso se redirige a la página de login.

  Para los demás errores, si no son del tipo HttpErrorResponse, se convierte a este tipo.

  En la configuración de la app se añade el interceptor a la lista de providers.

  Subida a Git/GitHub con el commit '[demo-05] Add HTTP interceptor for credentials'

- Para completar el **flujo de errores de autenticación**:

  - auth-repo: captura los errores de autenticación y emite un observable con la información del error en el tipo LoginResponse.
  - auth-store: actualiza la signal error con la información del error en el tipo LoginResponse.

  Se añade un pipe para mostrar los errores

  ```shell
  ng g pipe core/pipes/error --project demo-05
  ```

  En la página de login se muestra el error si existe en el store, utilizando el pipe creado.

  Subida a Git/GitHub con el commit '[demo-05] Improve handling of authentication errors' 


### Uso de httpResource con el POST de login

Comprobamos el correcto funcionamiento de los métodos alternativos de repo.loginResource y store.loginResource, que utilizan el recurso httpResource para hacer la llamada al backend.

En el submit del formulario de login se llama a store.loginResource

Subida a Git/GitHub con el commit '[demo-05] Use httpResource for login POST'

## Páginas y menu de navegación

Añadimos las páginas que incluirá la aplicación, además de las ya existentes HomePage, LoginPage y RegisterPage:

- features/products: ProductListPage (Public), ProductDetailPage (Public), ProductsAdminPage (Admin)
- features/auth: ProfilePage (User)
- features/about: AboutPage (Public)

```shell
ng g c features/products/pages/product-list-page --flat --project demo-05
ng g c features/products/pages/product-detail-page --flat --project demo-05
ng g c features/products/pages/products-admin-page --flat --project demo-05
ng g c features/auth/pages/profile-page --flat --project demo-05
ng g c features/about/about-page --flat --project demo-05
```

Todas ellas

- export default
- styleUrl: './page.css'
- hgroup con h1 / p
- title / subtitle como signals

- Se añaden las rutas correspondientes en app.routes.ts y product.routes.ts, con sus respectivos títulos y labels para el menú de navegación.

Se añade un menú de navegación en el header, con las opciones de menú correspondientes a las rutas definidas en app.routes.ts y product.routes.ts.

Subida a Git/GitHub con el commit '[demo-05] Add pages and navigation menu'


Se modifica el componente User para que cuando el usuario está autenticado, muestre dos iconos: uno para acceder a su perfil y otro para hacer logout.

Subida a Git/GitHub con el commit '[demo-05] Update User component to show profile and logout icons'

## Tipo de usuario y propiedad rol

Se ajustan los tipos de usuario:

- en UserState se incluye `role`, con el role del usuario, que puede ser `user` o `admin`.
- se añade un tipo `UserFromAPI` y sus derivzados, para los datos completos de usuario que devuelve el backend, incluyendo información personal, profesional y financiera.

Al hacer login, el backend no devuelve el role del usuario, por lo que se necesita una segunda request al endpoint `/auth/me` para obtener la información completa del usuario, incluyendo el role. Para incorporarla en el resultado del login, se añade un `switchMap` en el método login del store de usuario, que hace la segunda request y combina los resultados.

Ahora el store puede incorporar el role del usuario en la signal userState, y se puede usar para mostrar u ocultar opciones de menú según el role del usuario.

Subida a Git/GitHub con el commit '[demo-05] Add user role to user state'

### Problema con las cookies

Existe un problema con la cookie de usuario, creada en el backend con los parameters `httpOnly` y `secure`, pero sin el parámetro `sameSite`, lo que provoca que no se envíe la cookie en las requests desde el frontend, y por tanto no se pueda obtener la información completa del usuario. Para solucionarlo, se añade el parámetro `sameSite` con valor `none` en el backend de forma temporal.

1. Inicia sesión en Angular y deja abierta la página de login. 
2. En otra pestaña del mismo perfil de Chromium, abre la documentación de DummyJSON.
3. En la consola de esa pestaña, ejecuta el login con la cuenta pública de prueba. Al hacerlo desde dummyjson.com, Chromium guarda la cookie como propia.
   ```js
   (await fetch('/auth/login', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ username: 'emilys', password: 'emilyspass' }),
   })).status
4. En esa misma pestaña, abre Application → Storage → Cookies → https://dummyjson.com. Haz doble clic en la celda SameSite de accessToken y elige None. Conserva Secure y HttpOnly.
5. Vuelve a Angular y haz el login. En Network → /auth/me → Cookies puedes comprobar que viaja accessToken y que la respuesta es 200.


## Navegación y permisos de usuario

Se muestran las opciones del menú según el estado de autenticación del usuario.

Para eso se utilizan las guards de Angular, que permiten proteger las rutas según el estado de autenticación y los permisos del usuario.

- canActivate: permite acceder a una ruta si se cumple determinada condición.
- canDeactivate: permitir salir de una ruta si se cumple determinada condición.
- canMatch: similar a canActivate, pero se usa para coincidir con una ruta.
- canActivateChild: para proteger las rutas hijas según los permisos del usuario. 

- Crear guard de autenticación

```shell
ng g guard core/guards/auth --project demo-05 --implements CanActivate
```
Para la ruta `/profile` se añade la guard de autenticación, que permite acceder a la ruta si el usuario está autenticado.
Para la ruta `/products/admin` se añade a continuación de la anterior, la guard de permisos, que permite acceder a la ruta si el usuario tiene el permiso `admin`.

Subida a Git/GitHub con el commit '[demo-05] Add guards for authentication and permissions'

## Perfil de usuario

Para la página de perfil se crean cinco tabs, cada uno con su propio componente, para mostrar la información del usuario:

```shell
ng g c features/auth/components/tabs-profile --project demo-05
ng g c features/auth/components/tab-01-basic --project demo-05
ng g c features/auth/components/tab-02-physical --project demo-05
ng g c features/auth/components/tab-03-personal --project demo-05
ng g c features/auth/components/tab-04-professional --project demo-05
ng g c features/auth/components/tab-05-financial --project demo-05
```

El montage de los tabs se hace en el componente TabsProfile que toma dlos datos del fichero `tabs.data.ts` para iterar sobre el array que define los componentes de cada uno de los tabs. Cada tab tiene un título y un componente que se renderiza en el contenido del tab.

En el renderizado de cada tab se utiliza la directiva `ngComponentOutlet` para renderizar el componente correspondiente al tab seleccionado.

Subida a Git/GitHub con el commit '[demo-05] Add user profile tabs and components'

## Acerca de las cookies (Codex)

El navegador se autenticaría con una cookie de tu aplicación. 
Express leería esa cookie, recuperaría la sesión y llamaría a DummyJSON con el token guardado en el servidor. 
El navegador solo hablaría con /api/auth/... en el mismo origen desde el que cargó Angular.

```txt
Navegador ── Cookie: demo05.sid=… ──► Express
                                       │
                                       └── Authorization: Bearer … ──► DummyJSON
```

### 1. Iniciar sesión

1. Angular envía el formulario a POST /api/auth/login, una ruta de tu Express.

2. Express envía el usuario y la contraseña a https://dummyjson.com/auth/login. DummyJSON devuelve accessToken y refreshToken en el JSON. Express guarda esos tokens en una sesión del servidor, asociada a un identificador nuevo.

3. Express devuelve a Angular los datos de usuario que necesita la interfaz. En esa misma respuesta emite su propia cookie, cuyo valor es el identificador de sesión. El encabezado sería, por ejemplo:

```http
Set-Cookie: demo05.sid=<identificador-de-sesion>; Path=/; HttpOnly; Secure; SameSite=Lax
```

- HttpOnly impide que JavaScript lea la cookie. 
- Secure limita su envío a conexiones HTTPS en producción. 
- SameSite=Lax permite que viaje en las peticiones de Angular a Express porque ambos están en el mismo sitio. 
 
Al omitir Domain, la cookie queda asociada al host que la emitió. El Set-Cookie de DummyJSON se queda en la respuesta que recibió Express.

### 2. Consultar el perfil y recuperar la sesión al recargar

Cuando Angular llama a GET /api/auth/me, el navegador adjunta automáticamente Cookie: demo05.sid=…. Express busca la sesión correspondiente, toma el accessToken y llama a https://dummyjson.com/auth/me con Authorization: Bearer <accessToken>. 

Después devuelve a Angular los datos del perfil. Si la cookie falta o la sesión ha caducado, Express responde 401. El Bearer solo aparece en la llamada de Express a DummyJSON.

En tu código, AuthRepo apuntaría a /api/auth y AuthStore consultaría /api/auth/me al arrancar para recuperar el usuario. Esto importa porque hoy el guard comprueba userState() de inmediato. Al recargar /auth/profile, ese estado empieza vacío aunque el navegador conserve una cookie válida. El guard tendría que esperar a que termine la consulta antes de redirigir al login. 
[AuthRepo (line 9)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/auth/services/auth-repo.ts:9)
[Guard actual (line 8)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/core/guards/auth-guard.ts:8)

Tu configuración usa RenderMode.Prerender para todas las rutas. 
Puedes recuperar la sesión desde el navegador y usar RenderMode.Client para las rutas privadas, conservando el prerender de las públicas. 
Si quieres que el perfil llegue personalizado en el HTML inicial, esa ruta requiere RenderMode.Server y consultar la sesión de la petición entrante. [Configuración actual (line 3)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/app.routes.server.ts:3)
Modos de renderizado de Angular

### 3. Renovar y cerrar la sesión

- Renovación. Puedes empezar haciendo que la sesión local caduque junto con el accessToken. Si quieres mantenerla durante más tiempo, Express usa el refreshToken guardado para llamar a /auth/refresh y actualizar los tokens de esa sesión. Angular sigue usando su cookie.

- Cierre de sesión. Angular llama a POST /api/auth/logout. Express destruye la sesión y envía la cookie expirada con el mismo nombre y Path. Angular limpia userState() al recibir la respuesta. Como el navegador adjunta la cookie automáticamente, Express debe proteger las operaciones que cambian estado frente a CSRF. 
Una opción para estos POST es validar Origin frente al origen público de la app. Sesiones en Express · Prevención de CSRF

En tu proyecto, montaría las rutas /api/auth en server.ts, antes del manejador general de Angular, y usaría express-session para gestionar la cookie y la sesión. 

En desarrollo, si Angular y Express corren en puertos separados, configura el proxy de Angular CLI para que el navegador siga llamando a /api/auth en su propio origen. Para probar con secure: true, Express debe reconocer la petición como HTTPS. Si desarrollas por HTTP, configura secure: false solo en ese entorno. [Servidor actual (line 38)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/server.ts:38) · Proxy de Angular CLI · Cookies seguras en Express

## Autenticación mediante el servidor Express

### Prueba inicial

Probamos la posibilidad de cargar la lista de productos desde el servidor Express, que a su vez hace la llamada a DummyJSON. 

- se modifican las variables de entorno para que la URL del backend apunte a `/api/<products>` en lugar de `https://dummyjson.com/<products>`.

```ts
{
  frontUrl: 'http://localhost:4200',
  apiUrl: '/api',
  externalApiUrl: 'https://dummyjson.com'
}
```

- se ajusta el interceptor http para que no supervise llamadas que no sean a la app (frontUrl). De esta forma, las llamadas a `/api/<any>` no se interceptan y se envían al backend Express, que a su vez hace la llamada a DummyJSON.

```ts
  const isApp: boolean = req.url.includes(environment.frontUrl);

  if (!isApp) {
    return next(req);
  }
```

Subida a Git/GitHub con el commit '[demo-05] Use Express server for api routes - change environment variables'

Para ello se crea un endpoint `/api/products` en Express, que hace la llamada a `https://dummyjson.com/products` y devuelve la respuesta al cliente.


### Pendiente de comentar

[demo-05] Use Express server for api routes - Add [GET]/api/products route
[demo-05] Use Express server for api routes - Add [POST]/api/products route without session
[demo-05] Use Express server for api routes - Install session-express
[demo-05] Use Express server for api routes - Add auth routes login & me with session
[demo-05] Use Express server for api routes - Add auth routes logout closing session
[demo-05] Use Express server for api routes - Add Morgan for improve logs
[demo-05] Use Express server for api routes - Add unsubscribe in products list page
[demo-05] Use Express server for api routes - Add middleware for refresh and check session
[demo-05] Use Express server for api routes - Refactor getMeInfo() using store and repo

### Recuerdo de la session (RememberMe)

#### Cambios en el servidor Express

Se refactoriza el servidor Express

- Se reubica en la carpeta `src/server` redefiniendo el valor en angular.json para el proyecto demo-05.
- Se reubican los middleware y helpers en el archivo `src/server/middleware.ts` 
- Se reubican los controladores en el archivo `src/server/controllers.ts`

Se añaden las nuevas funcionalidades: 

- el controller del POST `[POST]/api/auth/login` guarda en la sesión del servidor el valor de `rememberMe` recibido en el body de la request, junto con los tokens de acceso y refresco recibidos del backend.

- Se extrae como fichero el controller `getProfileController`, que ahora será utilizado por la ruta `[GET]/api/auth/me` y por la nueva ruta `[POST]/api/auth/refresh`, que se añade para renovar la sesión del usuario.

- el controller del POST `[POST]/api/auth/logout` llama ahora a un función que destruye la sesión del usuario y limpia la cookie.

Entre los middleware:

- `requireActiveSession` se modifica para que llama a `destroySession` si la sesión ha caducado, evitando repetir este código, y devuelve un error 401 al cliente.

- `destroySession` destruye la sesión del usuario y limpia la cookie. Es reutilizada por el controller del logout y por el middleware `requireActiveSession` y `requireRememberedSession` cuando la sesión ha caducado.

- `requireRememberedSession`: es un nuevo middleware que comprueba si la sesión del usuario está activa. Si no lo está, llama a `destroySession`.

- `refreshSession` no se ha modificado.

A nivel de rutas

- [GET]'/api/auth/me' llama a `requireActiveSession`, `refreshSession` y `getProfileController`.
- [POST]'/api/auth/refresh' llama a `requireActiveSession`,`requireRememberedSession`, `refreshSession` y `getProfileController`.

El segundo de ellos permite renovar la sesión del usuario sin necesidad de que este haga login de nuevo, siempre que la sesión no haya caducado y el usuario haya marcado la opción `rememberMe` al hacer login.

Subida a Git/GitHub con el commit '[demo-05] Use Express server for api routes - Refactor server and add rememberMe functionality'

#### Cambios en la App de Angular

- en auth-repo:
  - nuevo tipo type SessionUser = UserFromAPI & { rememberMe: boolean };
  - remenber.me va en el body de la request de login y se guarda en la sesión del servidor.
  -  getMeInfo() cambia al tipo SessionUser
  -  se añade restoreSession() que llama al endpoint `[POST]/api/auth/restore` para renovar la sesión del usuario.

Subida a Git/GitHub con el commit '[demo-05] Use Express server for api routes - Add restoreSession() to auth-repo'

- Guards async. Un primer paso, convertidas al uso de observables

```ts
export const loggedGuard: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);
  const verifyUser = (): Observable<UserState | null> => {
    if (authStore.userState()) {
      return of(authStore.userState());
    }

    console.log('loggedGuard: userState is null, redirecting to login ...');
    authStore.clearState();
    return of(null);
  };
  return verifyUser().pipe(
    map((userState) => (userState ? true : router.createUrlTree(['/auth', '/login']))),
  );
};

export const adminGuard: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  const verifyUserRole = (role = 'admin'): Observable<UserState | null> => {
    if (authStore.userState()?.role === role) {
      return of(authStore.userState());
    }

    console.log('adminGuard: userState.role is not admin, redirecting to home ...');
    authStore.clearState();
    return of(null);
  };
  return verifyUserRole().pipe(
    map((userState) => (userState ? true : router.createUrlTree(['/']))),
  );
};
```

Subida a Git/GitHub con el commit '[demo-05] Use Express server for api routes - Convert guards to observables'

- Un segundo paso, verify user se lleva al store de usuario, que llama a `restoreSession()` y devuelve el observable mapeado.

```ts
  constructor() {
    afterNextRender(() => {
      if (!this.userState() && !this.isLoading()) {
        this.verifyUser().subscribe();
      }
    });
  }

  verifyUser(): Observable<UserState | null> {
    if (this.userState()) {
      return of(this.userState()!);
    }

    console.log('verifyUser: userState is null, restoring session ...');
    return this.#repo
      .restoreSession()
      .pipe(
        map((userState: SessionUser) => {
          const { rememberMe, ...userInfo } = userState;
          this.#userState.set({
            id: userInfo.id.toString(),
            username: userInfo.username,
            email: userInfo.email,
            firstName: userInfo.firstName,
            lastName: userInfo.lastName,
            gender: userInfo.gender,
            image: userInfo.image,
            role: userInfo.role,
            rememberMe: rememberMe,
            loginDate: new Date(),
          });
          this.#user.set(userInfo);
          console.log('verifyUser: session restored, userState:', this.userState());
          return this.#userState() as UserState;
        }),
      )
      .pipe(
        catchError((error) => {
          console.error('verifyUser: restoreSession error:', error);
          this.clearState();
          this.#user.set(null);
          return of(null);
        }),
      );
  }
```

Además el tipo SessionUser pasa el archivo de tipos auth.types.ts.

Subida a Git/GitHub con el commit '[demo-05] Use Express server for api routes - Move verifyUser() to auth-store and refactor it'

Correcciones con Codex

1. loggedGuard construye mal la URL del login. Comprobé con el Router que ['/auth', '/login'] genera /auth/%2Flogin. La ruta comodín acaba enviando al usuario a Inicio. Cambio mínimo: usar router.createUrlTree(['/auth', 'login']). [auth-guard.ts (line 34)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/core/guards/auth-guard.ts:34)
2. La recarga del perfil pierde la página solicitada. Las rutas privadas quedan bajo RenderMode.Prerender. El servidor de desarrollo respondió 302 hacia /home al abrirlas directamente. Con Remember me marcado, el navegador recuperó el usuario después, ya en Inicio. Cambio mínimo: descomentar las dos reglas RenderMode.Client para auth/profile y products/admin antes de **. Esto permite decidir la navegación inicial en el navegador, con su cookie. [app.routes.server.ts (line 3)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/app.routes.server.ts:3) · Renderizado en Angular
3. adminGuard puede rechazar a un administrador antes de que llegue la respuesta. Reproduje el caso con una restauración pendiente. adminGuard lee null mientras loggedGuard espera a Express. Además, cuando el usuario tiene un rol normal, el guard le borra el estado por intentar entrar en Administración. Su siguiente visita al perfil vuelve a intentar restaurar la sesión y, si había desmarcado Remember me, Express la cierra. Cambio mínimo: dejar canActivate: [adminGuard] y hacer que ese guard espere verifyUser(). Si recibe null, manda al login. Si recibe un usuario con otro rol, manda a Inicio sin llamar a clearState(). [auth-guard.ts (line 53)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/core/guards/auth-guard.ts:53) · [product.routes.ts (line 23)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/products/routes/product.routes.ts:23)
4. verifyUser() da por válida la sesión si hay un usuario en memoria. Para simular la pérdida de la cookie, la eliminé con la aplicación abierta. Aun así pude navegar a Administración y Angular no hizo ninguna consulta a Express. Cambio mínimo: en lugar de devolver of(this.userState()), consultar getMeInfo() si hay usuario en memoria y restoreSession() si el estado está vacío. Si el guard ya carga el perfil con ese cambio, quita el getMeInfo() del constructor de ProfilePage para evitar repetir la petición 
[auth-store.ts (line 36)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/auth/services/auth-store.ts:36) · [profile-page.ts (line 30)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/auth/pages/profile-page.ts:30)


- Dos restauraciones simultáneas. En una prueba con respuesta demorada, afterNextRender y el guard iniciaron cada uno su POST /restore.	
Compartir el observable de la petición en curso con share() y liberar la referencia con finalize al terminar. [auth-store.ts (line 28)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/auth/services/auth-store.ts:28)

```ts
verifyUser(): Observable<UserState | null> {
  if (this.#sessionRequest$) {
    return this.#sessionRequest$;
  }

  const currentUser = this.userState();
  const request = currentUser ? this.#repo.getMeInfo() : this.#repo.restoreSession();

  this.#sessionRequest$ = request.pipe(
    map(({ rememberMe, ...userInfo }) => {
      const id = userInfo.id.toString();
      const userState: UserState = {
        id,
        username: userInfo.username,
        email: userInfo.email,
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        gender: userInfo.gender,
        image: userInfo.image,
        role: userInfo.role,
        rememberMe,
        loginDate: currentUser?.id === id ? currentUser.loginDate : new Date(),
      };

      this.#userState.set(userState);
      this.#user.set(userInfo);
      return userState;
    }),
    catchError((error) => {
      console.error('verifyUser: session verification error:', error);
      this.clearState();
      this.#user.set(null);
      return of(null);
    }),
    finalize(() => {
      this.#sessionRequest$ = undefined;
    }),
    share(),
  );

  return this.#sessionRequest$;
}
```

- El perfil anterior queda en memoria al cerrar sesión. Confirmé que userState() queda en null y user() sigue teniendo el perfil.	
Añadir this.#user.set(null) a clearState() y llamar a ese método cuando el logout tenga éxito. [auth-store.ts (line 159)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/auth/services/auth-store.ts:159)

- El mensaje al fallar el login sale vacío. La respuesta que vi tiene el campo error, pero el pipe busca message.	Usar error.error?.message ?? error.error?.error ?? error.message. 
[show-error-pipe.ts (line 10)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/core/pipes/show-error-pipe.ts:10)

- El formulario escribe la contraseña en consola. El console.log del repositorio imprime body entero.	Quitar ese console.log o registrar solo la URL. 
[auth-repo.ts (line 18)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/auth/services/auth-repo.ts:18)

- La fecha de inicio de sesión cambia al restaurarla. verifyUser() asigna new Date() y el perfil la presenta como fecha de login.	Hacer loginDate opcional y dejarla vacía al restaurar si Express no devuelve la fecha original. [auth-store.ts (line 57)](C:/Desarrollo/Teaching_Courses/Frontent/Angular/Angular.Studio/ssr-studio/projects/demo-05/src/app/features/auth/services/auth-store.ts:57)

(Sin hacer este último cambio, la fecha de login se pierde al restaurar la sesión y el usuario ve que ha cambiado la fecha de login al recargar la página.)

- Opcionales las propiedades `rememberMe` y `loginDate` opcionales en el tipo UserState 
- La propiedad `rememberMe` opcional en el tipo UserFromAPI para prescindir del tipo SessionUser y usar directamente UserFromAPI en el store de usuario.

Subida a Git/GitHub con el commit '[demo-05] Use Express server for api routes - Fix issues with session restoration and guards (Codex suggestions)'

## Child Routes y loadChildren

En lugar de usar children en las rutas de navegación, se usa loadChildren para cargar los módulos de forma lazy. Esto permite que cada módulo tenga sus propias rutas y componentes, y que se carguen solo cuando el usuario navega a esa ruta.

Subida a Git/GitHub con el commit '[demo-05] Use loadChildren for lazy loading of modules'

## Registro de usuario

### Formulario inicial

Los custom controls de Select y RadioButtons se actualizan para que admitan como lista de valores 
- un array de datos maestros (objetos con label y value) 
- un array de strings.

Se reutiliza un formulario de registro de ejemplos anteriores. De momento los campos no coinciden con el formato de datos esperado por el API de DummyJSON, pero se puede usar para probar el flujo de registro de usuario.

Subida a Git/GitHub con el commit '[demo-05] Add initial user registration form'

### Backend y Servicios 

En el server se añade el endpoint `[POST]/api/auth/register` ligado al controller `registerController`,

En el controller NO se hace la llamada a DummyJSON para registrar el usuario, ya que DummyJSON no permite registrar usuarios. Las operaciones que simula en usuarios necesitan un acceso con token de administrador por lo que noi están pensadas para el flujo de registro de usuario. 

El controller se limita a devolver un objeto con los datos del usuario recibido en el body de la request, simulando que se ha registrado correctamente.

En auth-repo se añade el método registerUser() que hace la llamada al endpoint `[POST]/api/auth/register` del backend Express y retorna un observable con los datos del usuario registrado.

En el submit del formulario de registro se llama a repo.registerUser(), No se pasa por  el store dado que el registro de usuario no implica un login automático y por tanto no actualiza las signals del store según el resultado de la operación. En lugar de ello redirige a la página de login. 

Subida a Git/GitHub con el commit '[demo-05] Add user registration endpoint and service'

