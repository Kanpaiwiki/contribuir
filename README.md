<p align="center">
  <a href="https://contribuir.kanpaiwiki.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/public/logo-dark.svg">
      <img src="docs/public/logo-light.svg" alt="KanpaiWiki" height="72">
    </picture>
  </a>
</p>

<h1 align="center">Guía para contribuir a KanpaiWiki</h1>

<p align="center">
  Qué datos van en KanpaiWiki y cómo se escriben, para que tus solicitudes se aprueben a la primera.<br>
  <a href="https://contribuir.kanpaiwiki.com"><strong>contribuir.kanpaiwiki.com</strong></a>
  · <a href="https://contribuir.kanpaiwiki.com/en/">English</a>
  · <a href="https://kanpaiwiki.com">kanpaiwiki.com</a>
</p>

---

[KanpaiWiki](https://kanpaiwiki.com) es una wiki comunitaria de anime, manga y contenido asiático: cualquiera puede sugerir que se cree o se corrija una ficha, y la moderación revisa cada solicitud. Esta guía reúne los criterios con los que se revisan: los mismos que siguen los moderadores.

El **cómo** (botones, estados de una solicitud) está en el [centro de ayuda](https://kanpaiwiki.com/help/contributing/suggest-changes); aquí va el **qué**.

## Qué hay en la guía

- **[Antes de enviar](https://contribuir.kanpaiwiki.com/getting-started/)**: cómo se revisa una solicitud, qué fuentes valen y qué no se admite.
- **[Obras](https://contribuir.kanpaiwiki.com/works/)**: anime, manga, series y películas campo a campo: títulos y sinónimos, tipo y formato, fechas, episodios, personajes y staff, relaciones y enlaces.
- **[Fichas](https://contribuir.kanpaiwiki.com/entries/characters)**: personajes, personas, compañías, grupos y canciones.
- **[Imágenes](https://contribuir.kanpaiwiki.com/images)**: qué portadas, banners y fotos se aceptan.
- **[Valores](https://contribuir.kanpaiwiki.com/values)**: las listas cerradas de los formularios (formatos, estados, géneros, ocupaciones…).

## ¿Algo no está claro o falta un caso?

- Abre un [*issue*](https://github.com/Kanpaiwiki/contribuir/issues) contando el caso (con un ejemplo de ficha si lo hay).
- O, mejor, un *pull request* con la corrección. Cada página tiene un enlace «Proponer un cambio en GitHub».

Los cambios de criterio los aprueba la moderación de KanpaiWiki antes de fusionarse. Para comentarlo antes, en el [Discord de KanpaiWiki](https://discord.com/invite/9WjnB3fWXu).

---

## Para trabajar en este repositorio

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

### Desarrollo

Requiere Node 22.

```bash
npm install
npm run docs:dev      # servidor local con recarga
npm run docs:build    # web estática en docs/.vitepress/dist
```

#### Actualizar los valores

Con el entorno de desarrollo de KanpaiWiki levantado (o `VALORES_URL` apuntando a otra API):

```bash
npm run valores
```

Descarga `/api/v1/dictionaries` y guarda en `docs/datos/valores.json` los diccionarios que usa la guía. Se commitea cuando cambia algún diccionario en la API.

### Despliegue

- `Dockerfile`: desarrollo (`vitepress dev` en el puerto 5173, con el código montado como volumen).
- `Dockerfile.prod`: compila la web y la sirve con `vitepress preview` en el puerto 4173.

En los dos casos, el proxy de KanpaiWiki la publica en su dominio (`contribuir.kanpaiwiki.com`).

## Licencia

El contenido y el código de este repositorio están bajo [CC BY 4.0](LICENSE): se pueden copiar y adaptar citando a KanpaiWiki. Los nombres y el logo de KanpaiWiki no entran en la licencia.
