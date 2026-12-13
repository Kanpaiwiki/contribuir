# KanpaiWiki · Guía para contribuir

Qué datos se admiten en [KanpaiWiki](https://kanpaiwiki.com) y con qué criterio se escriben: títulos, fechas, formatos, personajes, staff, imágenes… Es lo que siguen los moderadores al revisar las solicitudes de edición y creación.

**Web:** https://contribuir.kanpaiwiki.com

El **cómo** (botones, estados de una solicitud) está en el [centro de ayuda](https://kanpaiwiki.com/help/contributing/suggest-changes); aquí va el **qué**.

## ¿Algo no está claro o falta un caso?

- Abre un *issue* contando el caso (con un ejemplo de ficha si lo hay).
- O, mejor, un *pull request* con la corrección. Cada página tiene un enlace «Proponer un cambio en GitHub».

Los cambios de criterio los aprueba la moderación de KanpaiWiki antes de fusionarse.

## Estructura

```
docs/
├── index.md              Portada
├── empezar/              Cómo funciona, fuentes válidas, qué no se admite
├── obras/                Anime, manga, series y películas, campo a campo
├── fichas/               Personajes, personas, compañías, grupos y canciones
├── imagenes.md
├── valores.md            Listas cerradas de los formularios
└── datos/valores.json    Esas listas, exportadas de la API (generado)
```

Las listas de valores (formatos, estados, géneros, ocupaciones…) se pintan con el componente `<Valores clave="…" />` a partir de `docs/datos/valores.json`. Ese fichero no se edita a mano.

## Desarrollo

Requiere Node 22.

```bash
npm install
npm run docs:dev      # servidor local con recarga
npm run docs:build    # web estática en docs/.vitepress/dist
```

### Actualizar los valores

Con el entorno de desarrollo de KanpaiWiki levantado (o `VALORES_URL` apuntando a otra API):

```bash
npm run valores
```

Descarga `/api/v1/dictionaries` y guarda en `docs/datos/valores.json` los diccionarios que usa la guía. Se commitea cuando cambia algún diccionario en la API.

## Despliegue

- `Dockerfile`: desarrollo (`vitepress dev` en el puerto 5173, con el código montado como volumen).
- `Dockerfile.prod`: compila la web y la sirve con `vitepress preview` en el puerto 4173.

En los dos casos, el proxy de KanpaiWiki la publica en su dominio (`contribuir.kanpaiwiki.com`).
