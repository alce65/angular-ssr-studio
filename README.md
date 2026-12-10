# SSR Studio

Incluido en el Workspace de VSCode Angular.Modern

WorkShops (talleres) de Angular 22.x (2026)

Posibles ejercicios / talleres sobre SSR para cursos de Angular

Se crea directamente como Workspace de Angular al que luego se le añadirán los proyectos (app):

```shell
ng new ssr-studio --create-application=false  --ai-config  vscode
```

Se crea el WS incluyendo .editorconfig, .gitignore, readme.md, como un repo de git con un primer commit 'initial commit'.

Se usa git commit --amend para cambiar el mensaje del commit inicial a 'Initial commit' 

Se convierte el readme.md en readme.ng.md
Se añade un fichero readme.md con la información del workspace

```shell
git add .
git commit --amend -m "Initial commit"
```

Se añade un proyecto angular con:

```shell
ng g app demo-01 --style css --ssr false -t -s -p alc
```

Se añade un fichero demo-01.md con la información del proyecto demo-01 

Se añade un nuevo commit con el mensaje 'Add demo-01 project'

