# SSR

## Conceptos

SSR (**Server Side Rendering**) es una técnica de renderizado de aplicaciones web en la que el contenido de la aplicación se genera en el servidor y se envía al cliente como HTML. Esto permite que el contenido de la aplicación sea indexado por los motores de búsqueda y que la aplicación se cargue más rápido en el cliente.

- Los componentes HTML de Angular se renderizan en el servidor (prerenderizados) cuando se solicita alguna de las rutas de la aplicación y se envían al cliente como HTML. 
- El cliente (browser) crea el DOM a partir del HTML recibido del servidor.
- El cliente recibe el JavaScript de la aplicación y lo ejecuta.
- De alguna manera, el cliente debe actualizar el DOM creado a partir del HTML recibido del servidor con el DOM que genera la aplicación Angular. A este proceso se le llama **hidratación**. 
  

SSG (**Static Site Generation**) es una técnica de renderizado de aplicaciones web en la que el contenido de la aplicación se genera en el momento de la construcción (build) y se envía al cliente como HTML. Esto permite igualmente que el contenido de la aplicación sea indexado por los motores de búsqueda y que la aplicación se cargue más rápido en el cliente.

- similar a SSR, pero en lugar de generar el contenido de la aplicación en el servidor en el momento de la solicitud, se genera en el momento de la construcción (build) y se envía al cliente como HTML.
- cada vez que el contenido de la aplicación cambia, se debe volver a construir la aplicación para generar el nuevo contenido.
- es ideal para aplicaciones con contenido estático, como blogs, portafolios, documentación, etc.

Tanto SSR como SSG son estrategias de prenderización de contenido, con la diferencia de que este proceso se realiza en respuesta a una petición del cliente en el caso de SSR, mientras que en SSG se realiza en el momento de la construcción (build) de la aplicación.

En ambos casos, el cliente recibe primero el HTML prerenderizado y luego el JavaScript de la aplicación. Son al menos dos la estrategias para manejar este javascript de la aplicación en el cliente: 

- Hidratación (hydration) o reconciliación (reconciliation). El JS de la aplicación se ejecuta en el cliente y **restaura el DOM** creado a partir del HTML prerenderizado, para que coincida con el DOM generado por la aplicación Angular. Hay una duplicación de trabajo en el cliente, ya que se debe crear el DOM y luego actualizarlo. Esto incluye cosas como 
  - la reutilización de las estructuras del DOM renderizadas en el servidor
  - la persistencia del estado de la aplicación
  - la transferencia de datos de la aplicación que ya fueron recuperados por el servidor
  - otros procesos.

- Para minimizar este impacto, exista la **hidratación incremental** (incremental hydration), un tipo avanzado de hidratación que puede dejar secciones de tu aplicación deshidratadas y activar incrementalmente la hidratación de esas secciones a medida que se necesitan. Esta es la estrategia actualmente usada por Angular por defecto. Es similar al efecto de Suspense de React 18 conn hidratación selectiva, o en el caso de Astro, a la estrategia de las islas. 

- Resumabilidad (resumability), implementado inicialmente en Qwik. El HTML inicial ya incluye una parte del JS. Posteriormente , el cliente recibe el resto del JS de la aplicación y lo ejecuta para que la aplicación funcione. No hay duplicación de trabajo en el cliente, ya que no se crea el DOM a partir del HTML prerenderizado, sino que se reutiliza el DOM ya creado.

El cliente recibe el JavaScript de la aplicación y lo ejecuta para hidratar la aplicación, reutilizando el estado generado por el servidor.


### Ventajas del SSR

- Mejora el SEO de la aplicación, ya que los motores de búsqueda pueden indexar el contenido de la aplicación.
- Mejora la velocidad de carga de la aplicación, ya que el cliente recibe el HTML prerenderizado y puede mostrarlo al usuario mientras se carga el JavaScript de la aplicación. Esta mejora se ve en los valores de las métricas de Core Web Vitals, especialmente en el LCP (Largest Contentful Paint) y en el TBT (Total Blocking Time).
- Mejora el rendimiento de la aplicación (performance), ya que el cliente puede mostrar inmediatamente el contenido de la aplicación (HTML, CSS) mientras se carga el JavaScript de la aplicación. Esto es especialmente útil en dispositivos móviles con conexiones lentas.
- Se disminuyen las peticiones al servidor, ya que podemos hacer peticiones fetch desde el servidor y enviar al cliente el HTML prerenderizado con los datos obtenidos de la fuente de datos (e.g. API REST). Además, el cliente puede reutilizar el estado generado por el servidor.

### Desventajas del SSR

- Dependiendo de la complejidad de la aplicación, el tiempo de renderizado en el servidor puede ser mayor que el tiempo de renderizado en el cliente. Esto puede afectar a la velocidad de carga de la aplicación.
- Aumenta la complejidad de la aplicación, ya que debemos tener en cuenta que el código se ejecuta en el servidor y en el cliente. Por ejemplo, no podemos usar `window`, `document` o `localStorage` en el código que se ejecuta en el servidor.
- Puede verse afectada la UX de la aplicación, por ejemplo en caso de conexiones lentas, dado que cada ruta requiere una petición al servidor.

## SSR en Angular Moderno (desde Angular 17)

El schematic de Angular para crear un proyecto con SSR incluye la generación de los archivos necesarios para la configuración del servidor y la compilación del código para el entorno de servidor.

- `src/server.ts`: Archivo principal del servidor. Levanta un servidor de Node con Express. El servidor recibe el bootstrap de la aplicación definido en el siguiente fichero. 
- `src/main.server.ts`: Punto de entrada para la aplicación del lado del servidor. Exporta una función que recibirá un contexto desde el servidor Node y utiliza las configuraciones definidas en el siguiente fichero.
- `src/app/app.config.server.ts`: Configuración de la aplicación para el entorno del servidor. Define las configuraciones para el servidor, incluyendo sus rutas, definidas en el siguiente fichero, y hace `merge` con las definidas para el cliente, que siguen estando en `src/app/app.config.ts`. En este último, entre los providers se habrá incluido `provideClientHydration()`, que es necesario para que el cliente pueda reutilizar el estado de la aplicación generado por el servidor.
- `src/app/app.routes.server.ts`: Configuración de las rutas para el entorno del servidor. Define las rutas para el servidor estableciendo para todas ellas el modo `Prerender`.

## Rutas y opciones de renderizado

A nivel de rutas, Angular permite definir el modo de renderizado para cada ruta. Los modos disponibles son:

- `Prerender`: La ruta se renderiza en el servidor y se envía al cliente como HTML. El cliente reutiliza el estado generado por el servidor para hidratar la aplicación. Este es el modo recomendado para la mayoría de las rutas.

- `Client`: La ruta se renderiza en el cliente. El servidor envía un HTML vacío y el cliente renderiza la aplicación. Este modo es útil para rutas que no necesitan ser prerenderizadas, como rutas de administración o rutas que requieren autenticación.

- `Server`: La ruta se renderiza en el servidor y se envía al cliente como HTML. El cliente no reutiliza el estado generado por el servidor y renderiza la aplicación desde cero. Este modo es útil para rutas que necesitan ser prerenderizadas pero no necesitan ser hidratadas, como rutas de contenido estático.
