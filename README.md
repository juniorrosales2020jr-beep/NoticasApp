
# NoticiasApp

## Descripción

NoticiasApp es una aplicación móvil desarrollada con NativeScript,
Angular y TypeScript, como parte del curso NativeScript, Angular y Redux.

El proyecto está basado en el template Drawer Navigation de NativeScript
y permite consultar y agregar noticias mediante una interfaz móvil
con navegación lateral.

## Tecnologías utilizadas

- NativeScript CLI 9.1.2
- NativeScript Core 9.1.4
- Angular 22.0.8
- TypeScript
- Node.js
- CSS y SCSS
- Android Studio
- Git y GitHub

## Funcionalidades

- Consultar noticias.
- Agregar nuevas noticias.
- Validar el contenido de una noticia.
- Navegar mediante un menú lateral personalizado.
- Compartir información entre componentes mediante un servicio global.
- Aplicar estilos específicos para Android e iOS.
- Mostrar contenido específico según la plataforma.
- Visualizar un icono personalizado.

## Cumplimiento de los requisitos

| N.º | Requisito | Implementación |
| --- | --- | --- |
| 1 | Template Drawer Navigation | Enrutamiento modularizado por features |
| 2 | Dos componentes nuevos | NoticiasComponent y AgregarNoticiaComponent |
| 3 | Nuevo módulo funcional | NoticiasModule |
| 4 | Submódulo de routing | NoticiasRoutingModule |
| 5 | Integración con Side Drawer | app.component.html |
| 6 | Servicio global | NoticiasService registrado en AppModule |
| 7 | Uso de ngFor | noticias.component.html |
| 8 | CSS por plataforma | noticias.component.android.css y noticias.component.ios.css |
| 9 | Icono personalizado | noticias_icon.png en App_Resources |
| 10 | Asignación exclusiva para Android | Condicional isAndroid en NoticiasComponent |

## Estructura del módulo desarrollado

    src/app/
    ├── domain/
    │   └── noticias.service.ts
    └── noticias/
        ├── noticias.module.ts
        ├── noticias-routing.module.ts
        ├── noticias.component.ts
        ├── noticias.component.html
        ├── noticias.component.css
        ├── noticias.component.android.css
        ├── noticias.component.ios.css
        └── agregar/
            ├── agregar-noticia.component.ts
            └── agregar-noticia.component.html

## Instalación

Es necesario contar con Node.js, NativeScript CLI y un entorno
de desarrollo Android correctamente configurado.

Instalar las dependencias:

    npm ci

Verificar el entorno:

    ns doctor android

Ejecutar la aplicación:

    ns run android

## Template utilizado

@nativescript/template-drawer-navigation-ng@9.1.2

Se utilizó la versión actualizada del template Drawer Navigation,
disponible mediante NPM.

## Consideraciones

- La aplicación fue desarrollada y probada en Android.
- Se incluyen estilos específicos para iOS, sin pruebas de ejecución
  en dicha plataforma.
- Las noticias se almacenan temporalmente en memoria mediante
  un servicio de Angular.
- El proyecto corresponde a la implementación móvil.

## Versión

1.0.0

## Proyecto académico

Curso: NativeScript, Angular y Redux.
