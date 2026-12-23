# Login y registro con Supabase y SSR. 

Elementos de login y registro contra la API de Supabase.

En este proyecto se añadirá SSR después de su creación y de haber incorporado el src de demo-03:
Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

```shell
ng g app demo-06 --style css --ssr false -t -s -p alc
```

Se añade un fichero demo-06.md con la información del proyecto demo-06 

Se añade un nuevo commit con el mensaje '[demo-06] Add initial project'

```shell
git add .
git commit -m "[demo-06] Add initial project"
```

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.

Se sustituye 'demo 03' por 'demo 06' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-06] Add src from demo-03'

```shell
git add .
git commit -m "[demo-06] Add src from demo-03 (Layout)"
```

## Se añade SSR al proyecto 

Se añade SSR al proyecto demo-06 con:

```shell
ng add @angular/ssr --project demo-06
```

Crea los ficheros

- `projects/demo-06/src/main.server.ts`
- `projects/demo-06/src/app/app.config.server.ts`
- `projects/demo-06/src/app/app.routes.server.ts`
- `projects/demo-06/src/server.ts`

Actualiza 

- `projects/demo-06/src/app/app.config.ts` para añadir a los providers `provideClientHydration`.

Y los ficheros de configuración del proyecto:

- `angular.json`, para añadir la configuración de SSR en el build
  
    ```json
    "server": "projects/demo-06/src/main.server.ts",
    "outputMode": "server",
    "security": {
      "allowedHosts": []
    },
    "ssr": {
      "entry": "projects/demo-06/src/server.ts"
    }
  ```

  En la configuración de seguridad, se añade `localhost` a los `allowedHosts` para permitir la ejecución de la aplicación en el entorno local.

- `package.json`, para añadir el script `"serve:ssr:demo-06": "node dist/demo-06/server/server.mjs"` 
- `projects/demo-06/tsconfig.app.json`, para añadir `node` a los `types`.

Se añade un nuevo commit con el mensaje '[demo-06] Add SSR'

```shell
git add .
git commit -m "[demo-06] Add SSR"
```

## Install supabase

```shell
npm install @supabase/supabase-js
```

Añade la dependencia en package.json (y en package-lock.json=

Subida a Git/GitHub con el commit '[demo-06] Install supabase'

## Add environments

Crear environments de nuestra app

```shell
ng g environments --project demo-06
```

El contenido, similar en ambos, será el siguiente:

```ts
export const environment = {
  production: false / true,
  supabaseUrl: 'https://nyelwuirovgcjaqacmwf.supabase.co',
  supabasePublishableKey: 'sb_publishable_ivzFejGYgydpE85FqhRbAQ_AH_7bl09',
}
```

- Subida a Git/GitHub con el commit '[demo-06] Add environment files'
- Reinicio de ng serve para aplicar los cambios de environment


## Elementos de demos anteriores

- Design System
  - Card
  - Separator
- Auth Store inicial se limita a definir el estado como signals: 
  userState, isLoading, error, user
- Core Components modificados
  - Socials
  - Header (incluye User y depente de auth-store)
  - User (depende de auth-store)
- En los environments se añade la propiedad `title` para poder mostrar el título de la app

Subida a Git/GitHub con el commit '[demo-06] Add core elements from demo-05'

- Páginas de Auth (eliminando las referencias a los componentes)
  - Login
  - Register
  - Profile
- Pipe para mostrar errores
- Rutas de Auth y su uso desde las rutas de la app

Subida a Git/GitHub con el commit '[demo-06] Add auth pages and routes'

## Tipos y servicios de autenticación

Se crea features/auth/types/profile.ts con los tipos de datos de usuario 

```ts
export interface Profile {
  id?: string
  username: string
  website: string
  avatar_url: string
}
```

Se crea el servicio auth-repo para manejar la autenticación con Supabase:

```shell
ng g s features/auth/services/auth-repo --project demo-06  
```

Se sube a Git/GitHub con el commit '[demo-06] Add auth-repo service'

## Opciones de login

Al usar Supabase, podemos usar varias opciones de login, como:

- Login con email y password
- Login con magic link (enlace mágico)...

- Recuperamos el componente Menu, de proyectos anteriores
- Lo incorporamos en login-page
- En la configuración del provider de rutas, añadimos la opción withComponentInputBinding
- Ajustamos las rutas de login en auth.routes.

Las posibles opciones de login y el logout se leen como parámetros de la ruta y loguin page incorpora un @switch para mostrar el componente correspondiente.

Se sube a Git/GitHub con el commit '[demo-06] Add login options'

## Componentes de login

Se incorporan de proyectos anteriores:

- Design System
  - Input
  - Checkbox

Para el **login con email y password** se incorpora de proyectos anteriores.

- Components Auth
  - Login Form 

Para el **login con magic link** se crea un nuevo componente.

```shell
ng g c features/auth/components/login-magic --project demo-06
```

El template del componente es similar al de login-form, pero con un solo campo de email y un botón de submit.

Se sube a Git/GitHub con el commit '[demo-06] Add login components'

## Ajustes en la lógica del login

Para probar el funcionamiento se puede usar un [correo temporal](https://temp-mail.org/es)

Se definen correctamente los tipos de types/auth.ts, de acuerdo con los ya definidos por supabase.

Se define correctamente el tipo userState en types/user.ts, de acuerdo con los datos que estarán disponibles al hacer login.

Se incorpora en design el componente checkbox, y se usa en el login-form para permitir al usuario indicar si quiere que se le recuerde o no.

Se ajustan los métodos de login en auth-repo para que devuelvan el tipo correcto de respuesta, y se ajusta la lógica del login-form para que use el store y actualice el estado en función de la respuesta de la API de Supabase.

El flujo del login es el siguiente:

Formulario de login (login-form) 
  -> submit()
  -> método #login()
  -> auth-store
    -> método loginState()
      -> auth-repo 
        -> método login()
          -> supabase.auth.signInWithPassword()
            -> llamada a Supabase API
            -> si la respuesta es
              - exitosa: procesa la respuesta y devuelve un LoginResponse.
                guarda las credenciales en localStorage
              - fallida: maneja el error y devuelve un LoginResponse con el error
        -> procesa la respuesta de la API y devuelve un LoginResponse
    -> loginState() procesa la respuesta de la API y actualiza el estado del store

Subida a Git/GitHub con el commit '[demo-06] Adjust login logic'

## Preparación en Supabase

Para que el registro incluya los campos de nombre, apellido, género..., se añaden estos campos a la tabla `profiles` en Supabase.

```sql
-- 1. Eliminar trigger y función previos
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user() cascade;

-- 2. Eliminar tabla previa y recrearla
drop table if exists public.profiles cascade;
create table public.profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  first_name text,
  surname text,
  gender text,
  role text,
  remember_me boolean,
  avatar_url text,
  website text,

  constraint username_length check (char_length(username) >= 3)
);

-- 3. Permisos
grant select on public.profiles to anon;
grant select, insert, update on public.profiles to authenticated;

-- 4. RLS y políticas de profiles
alter table public.profiles enable row level security;

drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

drop policy if exists "Users can insert their own profile." on public.profiles;
create policy "Users can insert their own profile." on public.profiles
  for insert with check ((select auth.uid()) = id);

drop policy if exists "Users can update own profile." on public.profiles;
create policy "Users can update own profile." on public.profiles
  for update using ((select auth.uid()) = id);

-- 5. Función y trigger para nuevos usuarios
create function public.handle_new_user()
returns trigger
set search_path = ''
as $$
begin
   insert into public.profiles (
    id, username, first_name, surname, gender,
    role, remember_me, avatar_url, website
  )
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'username',
      new.raw_user_meta_data->>'user_name'
    ),
    new.raw_user_meta_data->>'first_name',
    new.raw_user_meta_data->>'surname',
    new.raw_user_meta_data->>'gender',
    coalesce(new.raw_user_meta_data->>'role', 'user'),
    coalesce((new.raw_user_meta_data->>'remember_me')::boolean, false),
    new.raw_user_meta_data->>'avatar_url',
    new.raw_user_meta_data->>'website'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 6. Bucket de Storage público (idempotente)
insert into storage.buckets (id, name, public)
  values ('avatars', 'avatars', true)
  on conflict (id) do update set public = excluded.public;

-- 7. Políticas RLS de storage.objects
drop policy if exists "Avatar images are publicly accessible." on storage.objects;
create policy "Avatar images are publicly accessible." on storage.objects
  for select using (
    bucket_id = 'avatars'
    and storage.allow_any_operation(array['object.get_authenticated_info', 'object.get_authenticated'])
  );

drop policy if exists "Signed-in users can upload an avatar." on storage.objects;
create policy "Signed-in users can upload an avatar." on storage.objects
  for insert to authenticated with check (bucket_id = 'avatars');

drop policy if exists "Anyone can update their own avatar." on storage.objects;
create policy "Anyone can update their own avatar." on storage.objects
  for update using ((select auth.uid()) = owner) with check (bucket_id = 'avatars');

drop policy if exists "Users can overwrite their own avatar" on storage.objects;
create policy "Users can overwrite their own avatar"
on storage.objects
for select to authenticated
using (
  bucket_id = 'avatars'
  and owner_id = (select auth.uid()::text)
  and storage.allow_only_operation('object.upload')
);

-- Source - https://stackoverflow.com/a/79655074
-- Posted by Zaman Rajpoot
-- Retrieved 2026-12-20, License - CC BY-SA 4.0
drop policy if exists "Allow authenticated users to view bucket" ON storage.buckets;
CREATE POLICY "Allow authenticated users to view bucket" ON storage.buckets FOR SELECT TO authenticated USING (true);

```

Por defecto Supabase tiene habilitado el envío de correos de confirmación al usuario para que confirme su cuenta. Se puede deshabilitar en la configuración de autenticación de Supabase: Authentication -> Configuration -> Sign-In providers 

La respuesta a un registro es un objeto AuthResponse con 
 - la información del usuario en un objeto data que incluye los datos de session y user, incluyendo en este user_metadata.
Al mismo tiempo 
- se guarda en la tabla profiles la información del usuario, incluyendo los campos de nombre, apellido y género.
- se guarda la información del usuario en localStorage, incluyendo los datos de session y user, incluyendo en este user_metadata.

Si no se ha deshabilitado la confirmación por correo, en estos datos se indica que el usuario no está confirmado y no se puede hacer login hasta que confirme su cuenta.

## Componente de registro

Se podría incorporar de proyectos anteriores:

- core/design-system
  - RadioButtons
  - Select
- Components Auth
  - Register Form

Alternativamente se crea un nuevo componente.

```shell
ng g c features/auth/components/register-form --project demo-06
```

Se incorpora el componente en register-page.

Se incluirán los campos

  email: string, por defecto en supabase para el login email/password
  password: string, por defecto en supabase para el login email/password
  username: string, incluido en la tabla profiles de Supabase
  firstName: string, incluido en la tabla profiles de Supabase
  surname: string, incluido en la tabla profiles de Supabase
  gender: string, incluido en la tabla profiles de Supabase, 
  rememberMe: boolean, incluido en la tabla profiles de Supabase,
  isOk: boolean, para indicar si el usuario acepta los términos y condiciones de uso.

Subida a Git/GitHub con el commit '[demo-06] Add register-form component'

## Ajustes en la lógica del registro

El registro se realiza a través del método supabase.auth.signUp(), que devuelve un objeto con la información del usuario y un error en caso de que haya ocurrido algún problema.

Además se envía un correo de confirmación al usuario para que confirme su cuenta.

Las lógicas de register y login pueden ser muy similares si esta deshabilitada la verificación por correo del registro. Se refactorizan los elementos comunes en auth-store y auth-repo para que puedan ser usados tanto por el login como por el registro.

Si la verificación por correo está habilitada, el registro no hace login del usuario, por lo que su lógica es más simple,

Subida a Git/GitHub con el commit '[demo-06] Adjust register & login logic'

## Componente logout

Se añade un nuevo componente para el logout, que simplemente llama al método logout del auth-store.

````shell
ng g c features/auth/components/logout --project demo-06
````

En auth.repo se añade el método logout() que llama a supabase.auth.signOut() y devuelve un observable con la respuesta de la API. Si no haay errores, se elimina el usuario logueado de la sesión del navegador y se cierra la sesión, eliminando todos los elementos de localStorage y luego disparando un evento "SIGNED_OUT".

El store

- guarda el estado del usuario logueado en localStorage
- llama al método logout de auth-repo,
- si el usuario ha indicado que quiere ser recordado, restablece las credenciales en localStorage.

Se sube a Git/GitHub con el commit '[demo-06] Add logout component and logic'

## Perfil del usuario

EL componente para mostrar el perfil del usuario logueado, se obtiene de la primera de las tabs de proyectos anteriores, en los que perfiles con mucha informaciónse distribuían en varias tabs 

Se añade en la página del perfil del usuario.

En el constructor de la página se actualizan los datos del perfil del usuario logueado, llamando al método getMe() del auth-store que

- llama al método getUser() del auth-repo, que llama a supabase.auth.getUser() para obtener la información del usuario que tiene iniciada la sesión.
- actualiza con los datos obtenidos el estado del store

Se sube a Git/GitHub con el commit '[demo-06] Add profile page and logic'

## Ajustes en la lógica del componente de magic login
  
- El login-magic llama al método de auth-store loginMagic() que llama a auth-repo.loginMagic() que llama a supabase.auth.signInWithOtp() pasando el email del usuario (magic link).
- el método de supabase devuelve un objeto AuthOtpResponse con la información del usuario y un error en caso de que haya ocurrido algún problema. Nuestro método del repo lo convierte en un observable.
- El método de auth-store procesa la respuesta de la API y actualiza el estado del store, incluyendo un mensaje para el usuario indicando que revise su correo electrónico para el enlace de inicio de sesión.

Se sube a Git/GitHub con el commit '[demo-06] Adjust login-magic logic'

## Edición del perfil de usuario

Creación de un componente para editar el perfil del usuario logueado, que permite modificar los campos de nombre, apellido y género.

```shell
ng g c features/auth/components/edit-profile --project demo-06
```

Inicialmente será un formulario al que añadiremos los campos que ya teníamos en el registro, y que se rellenará con los datos del usuario logueado.

Para actualizar los datos del perfil del usuario logueado, se añade un método updateProfile() en auth-repo que llama a supabase.auth.updateUser() pasando los datos del usuario a actualizar. Este método devuelve un observable con la respuesta de la API.

Subida a Git/GitHub con el commit '[demo-06] Add edit-profile component'

Como nueva funcionalidad, añadimos la posibilidad de que el usuario pueda subir un avatar, que se guardará en el bucket de storage de Supabase y se mostrará en su perfil.

Creamos en el core del proyecto un nuevo componente para subir ficheros, que usaremos para subir el avatar del usuario logueado.

```shell
ng g c core/design/file-upload --project demo-06
```

Incorporamos el componente en edit-profile y ajustamos la lógica para que al subir un avatar, se guarde en el bucket de storage de Supabase y se actualice la información del perfil del usuario logueado.

Incorporamos el avatar en la página de perfil del usuario logueado, para que se muestre el avatar del usuario.

Subida a Git/GitHub con el commit '[demo-06] Add file-upload component and avatar upload logic'

## Mejoras en la lógica de login y registro

La propiedad remenberMe del usuario logueado ahora se guarda en la tabla profiles de Supabase, y se usa para determinar si el usuario quiere que se le recuerde o no.

Esto implica cambios en los tipos y en el funcionamiento del login y registro, para que se guarde y se lea correctamente esta propiedad.

Subir a Git/GitHub con el commit '[demo-06] Adjust rememberMe logic in login and register'