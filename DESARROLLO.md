# Desarrollo de la guía para contribuir

La web está hecha con [VitePress](https://vitepress.dev), en español (raíz) e inglés (`docs/en/`).

```
docs/
├── index.md              Portada
├── getting-started/      Cómo funciona, fuentes válidas, qué no se admite
├── works/                Anime, manga, series y películas, campo a campo
├── entries/              Personajes, personas, compañías, grupos y canciones
├── images.md
├── values.md             Listas cerradas de los formularios
├── en/                   Lo mismo, en inglés
└── datos/valores.json    Esas listas, exportadas de la API (generado)
```

Las listas de valores (formatos, estados, géneros, ocupaciones…) se pintan con el componente `<Valores clave="…" />` a partir de `docs/datos/valores.json`. Ese fichero no se edita a mano.

## Ponerla en marcha

Requiere Node 22.

```bash
npm install
npm run docs:dev      # servidor local con recarga
npm run docs:build    # web estática en docs/.vitepress/dist
```

## Actualizar los valores

Con el entorno de desarrollo de KanpaiWiki levantado (o `VALORES_URL` apuntando a otra API):

```bash
npm run valores
```

Descarga `/api/v1/dictionaries` y guarda en `docs/datos/valores.json` los diccionarios que usa la guía. Se commitea cuando cambia algún diccionario en la API.

## Despliegue

- `Dockerfile`: desarrollo (`vitepress dev` en el puerto 5173, con el código montado como volumen).
- `Dockerfile.prod`: compila la web y la sirve con `vitepress preview` en el puerto 4173.

En los dos casos, el proxy de KanpaiWiki la publica en su dominio (`contribuir.kanpaiwiki.com`).
