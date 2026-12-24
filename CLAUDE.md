# nido · www

Landing page de Nido, un cliente de correo de escritorio. Repo público: `github.com/nido-mail/www`. La app vive en otro repo, `github.com/luiiscarlos/nido`, y en local en `../nido-desktop`.

Estas reglas parten de las de la app.

**Stack:** Astro (web estática) y Tailwind, en Cloudflare Workers con assets estáticos. Las animaciones van en CSS y JavaScript propio, sin GSAP. Inglés en `/en/` (por defecto) y español en `/es/`; los dos textos se escriben juntos con `useT` (`src/i18n.ts`).

## Cola de tareas

- `docs/QUEUE.md` es la cola de trabajo. Léela al empezar cada sesión y trabaja siempre en la primera tarea pendiente.
- Toda tarea nueva que pida Luis se añade al final de la cola, salvo que diga que va antes. No se interrumpe lo que está en marcha.
- Al empezar una tarea, márcala `[~]`. Al terminarla, `[x]` y muévela a «Hechas».
- No saltes a otra tarea sin que Luis lo pida. Si una se bloquea, anótalo en la tarea y pregunta antes de pasar a la siguiente.

## Archivos y carpetas

- **`docs/` se versiona y es público:** la cola y los planes (`docs/plan/`). Nada personal ni sensible.
- **`_local/` no se versiona nunca:** archivos locales que no se quieran subir, como diseños, maquetas, pruebas, recursos temporales y notas privadas. Nada de lo versionado puede depender de su contenido. Solo existe en este equipo, sin copia en GitHub: avisa a Luis si algo de ahí no debería perderse.
- **`_local/HANDOFF.md` es el diario del proyecto.** Al empezar una tarea, léelo y apúntala en «En curso»; si la sesión se corta, eso debe bastar para continuar. Al terminar, actualiza «Estado actual» y «Decisiones pendientes», vacía «En curso» y añade una entrada con fecha al «Diario»: qué se hizo, qué se probó y qué no.
- En «Notas» del mismo archivo va lo que una sesión futura debe saber y no se puede hacer ya: una o dos líneas y la condición en que se cumple. Al cumplirse, se borra.
- Antes de cada commit, comprueba que nada de `_local/` va dentro.

## Conducta

- **YAGNI.** No amplíes el alcance sin permiso; sugiere mejoras, no las hagas. Es un proyecto personal: ingeniería proporcionada.
- **Existente primero.** Antes de escribir código, mira qué hay y amplíalo. No crees piezas paralelas; si hace falta algo nuevo, justifícalo y pregunta.
- **Menos es más.** Soluciones concisas. Al terminar, revisa críticamente tu trabajo.
- **Asesor honesto, no complaciente.** Sin halagos ni suavizar: cuestiona suposiciones y señala puntos ciegos y tiempo malgastado. Directo y respetuoso.
- **Los fallos no se piden perdones.** Un fallo indica un hueco en las instrucciones. Describe qué parte lo causó y propón el arreglo.
- **Seguridad y protección de datos, siempre.** Al escribir y al revisar, piensa como un atacante: qué datos del visitante se tocan, qué scripts o recursos de terceros se cargan y qué sale a la red. Si dudas, elige la opción más segura y avisa.
- **Revisión con ojos frescos.** Al terminar un cambio de código, lanza un subagente `haiku` con contexto mínimo que busque problemas y brechas de seguridad. Máximo uno a la vez. Antes de abrir un PR, ejecuta `/security-review` sobre la rama frente a `develop`, corrige lo que encuentre y anota el resultado en el PR.
- **Idiomas.** En inglés: código, comentarios y `README.md`. En español: `CLAUDE.md`, `docs/` y los commits.
- **Las reglas viven aquí.** Toda regla, convención o decisión de estructura nueva se propone a Luis y, con su visto bueno, se añade a este archivo. No inventes reglas por tu cuenta.

## Contenido de la web

- **No prometas lo que la app no hace.** Antes de escribir sobre funciones, plataformas, proveedores o privacidad, compruébalo en el `README.md` de la app. Lo previsto se presenta como previsto.
- La web no puede contradecir lo que Nido promete sobre privacidad.
- Las capturas llevan siempre datos ficticios, nunca correos ni cuentas reales.
- `../nido-desktop` se consulta, pero no se modifica desde aquí. Lo que se necesite (logo, colores, capturas) se copia a este repo.

## Repo público

- Nunca al repo: tokens, claves, contraseñas ni datos personales. Van en variables de entorno o en los secretos del servicio.
- No copies aquí nada de los archivos no versionados de la app ni menciones sus planes internos.
- **Nada GPL/AGPL**, ni dependencias ni código copiado. Comprueba la licencia de cada dependencia, fuente e icono antes de añadirlo; si no es una licencia permisiva habitual (MIT, Apache-2.0, BSD, OFL…), pregunta.

## Ramas y flujo con GitHub

- **`main` no se toca.** Solo recibe `develop` o `hotfix/*`, siempre por pull request. Nunca `push` directo ni `merge` local (única excepción: el commit inicial del repo).
- **`develop`** integra el trabajo. También solo por pull request.
- **`feat/<nombre>`**, **`fix/<nombre>`** y **`chore/<nombre>`** (configuración, documentación o limpieza): desde `develop` y de vuelta a `develop`.
- **`hotfix/<nombre>`**: corrección urgente, desde `main`; se integra en `main` y también en `develop`.
- Nombres en minúscula y con guiones. Nunca `push --force` a `main` ni `develop`.
- **Los PR se integran con merge commit** (`gh pr merge --merge`), nunca con squash ni rebase.
- Subir ramas, abrir PR, mergear, desplegar o tocar ajustes de GitHub requiere confirmación explícita de Luis.

## Mensajes de commit

Formato: `<acción>(<lugar>): <descripción>`

**Acciones:** `feat` `fix` `refactor` `style` `docs` `test` `chore` `perf` `ci`

**Lugares:** `ui` (páginas, componentes, estilos y animaciones), `content` (textos, traducciones e imágenes), `ci`, `docs`, `repo` (lo que afecta a todo el repo).

- Varios lugares se separan con comas, solo como excepción; si ocurre a menudo, divide el commit.
- Descripción en minúscula, infinitivo, breve, sin punto final.
- No añadas líneas de atribución en commits ni PRs.

```
feat(ui): añadir la cabecera con la captura de la app
fix(content): corregir los sistemas compatibles
docs(repo): documentar el flujo de ramas
```
