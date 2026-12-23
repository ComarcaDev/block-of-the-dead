# Cambios

Todas las versiones de **Block of the Dead**. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones usan [SemVer](https://semver.org/lang/es/).

## [1.5.3] - 2026-12-23

### Corregido
- **Reto diario igual para todos**: las piezas y los zombies compartían el mismo azar, así que el orden de las piezas (y los carriles de los zombies) cambiaba según lo rápido que jugara cada persona. Ahora cada uno lleva el suyo y todos reciben lo mismo ese día.

## [1.5.2] - 2026-12-21

### Cambiado
- **Las fuentes se sirven desde el propio juego** y no desde Google Fonts: el navegador ya no conecta con Google al abrir el juego y los textos se ven con su fuente también sin conexión desde la primera visita. Son los mismos archivos, así que el aspecto no cambia.

### Corregido
- **Menos trabajo por fotograma**: la partida limpia zombies, guisantes y efectos sin crear listas nuevas en cada paso, y los zombies se ordenan para dibujarlos sin copiar la lista. Menos tirones por el recolector de basura en equipos modestos.
- **Importar un archivo de guardado**: un archivo de más de 1 MB o que no se puede leer muestra el aviso de archivo no válido (antes uno enorme podía bloquear la página y un error de lectura no avisaba).
- **Música**: si el equipo se atasca un momento, la música sigue desde ahí en lugar de tocar de golpe las notas atrasadas.

### Accesibilidad
- Los lectores de pantalla anuncian qué opción está elegida en los grupos de botones de Ajustes, la dificultad y las pestañas del almanaque (`aria-pressed`).

### Mantenimiento
- El service worker solo guarda archivos del propio sitio. Su prueba comprueba además que las fuentes se cargan y que la página no pide nada a otros dominios.

## [1.5.1] - 2026-12-17

### Corregido
- **El marcador muestra siempre la puntuación real**: antes solo cambiaba al subir 50 puntos o más y podía ir hasta 49 por detrás. La animación sigue saltando solo con 50 o más de golpe.
- **Con una conexión mala el juego ya no se queda esperando**: si la red no contesta en 3,5 segundos, abre con la copia guardada (y guarda la nueva cuando llega).
- **La caché de una versión nueva ya no guarda archivos de la anterior**: la instalación los pide sin pasar por la caché del navegador.

### Mantenimiento
- Prueba nueva del service worker en Chromium: guarda todo para jugar sin conexión, abre con la red colgada y abre sin conexión.
- GitHub Actions con Node 24, `actions/checkout` y `actions/setup-node` v7 (fijadas por SHA) y Playwright 1.66.

## [1.5.0] - 2026-11-19

### Añadido
- **Mundo 3 · La piscina**, con 5 niveles nuevos (11 a 15) de día y de noche:
  - los 4 carriles del centro son de agua, con azulejos, bordillo y reflejos que se mueven;
  - los zombies acuáticos salen solo por el agua y los de tierra, por el césped;
  - cada nivel nuevo explica en la elección de defensas lo que trae: la piscina, los buceadores y la niebla.
- **Defensas que se transforman en el agua**: un bloque que queda en un carril de agua cambia a su versión acuática y vuelve a la normal si una línea lo baja a tierra. Conserva la proporción de vida.
  - **Nenúfar tirador** (del lanzaguisantes): dispara desde el agua y alcanza a los buceadores;
  - **Alga trampa** (de la mina): hunde al primer zombie que la toca y se gasta. A los jefes les quita 1800 de vida;
  - **Remolino** (de la baba): cada 4 segundos empuja hacia atrás a los zombies de su carril y frena a quien lo muerde;
  - **Faro** (del girasol): ilumina su carril y los dos de al lado, quita la niebla y deja ver a los buceadores;
  - el resto de defensas flota sin cambiar.
- **5 zombies nuevos**:
  - **nadador** con flotador;
  - **buceador**: bajo el agua solo le dan los guisantes del nenúfar, o cualquiera si un faro ilumina su carril. Sale para morder;
  - **jinete de foca**: muy rápido y salta la primera defensa;
  - **buzo con casco**: lento y muy resistente;
  - **capitán ahogado**, el jefe del nivel 15: aplasta bloques y llama a nadadores cada 9 segundos.
- **Limpiafondos** en lugar del rodillo en los carriles de agua.
- **Música nueva** para la piscina y sonido de salpicadura.
- **3 logros nuevos**, 16 en total: completar el Mundo 3, derrotar al capitán y hundir a un zombie con un alga trampa.
- **Almanaque**: las 4 defensas acuáticas y los 5 zombies nuevos. Las defensas se descubren la primera vez que una cae al agua.
- **10 dibujos SVG nuevos**, también guardados para jugar sin conexión.
- **10 pruebas nuevas**, 85 en total.

### Cambiado
- Quien ya había ganado el nivel 10 puede jugar el nivel 11 directamente.

## [1.4.0] - 2026-11-19

### Añadido
- **App instalable (PWA)**:
  - el juego se puede instalar desde la web como una app en el móvil o el PC, con el botón **📲 Instalar app** del menú o de Ajustes;
  - el botón aparece cuando el navegador lo permite (Chrome, Edge o Android). En iPhone se usa Compartir → Añadir a pantalla de inicio.
- **Jugar sin conexión**:
  - un *service worker* guarda todos los archivos del juego, y con conexión siempre se sirve la versión más nueva;
  - cuando se publica una versión nueva, aparece un aviso con el botón **Actualizar**.
- **Icono propio de la app**, en SVG y en PNG de 32, 180, 192 y 512 px, con versión *maskable* para Android.
- **Móvil en vertical**:
  - panel más compacto, con nombres cortos en la tienda;
  - botones táctiles más grandes, en dos grupos (mover y acciones);
  - opción en Ajustes para poner los botones de mover a la izquierda o a la derecha.
- **Vista ampliada en vertical**, en Ajustes: recorta la parte final de la zona de los zombies para que el tablero se vea más grande. Los zombies entran por el borde.
- **4 pruebas nuevas**, 75 en total. Comprueban, entre otras cosas, que la lista de archivos sin conexión incluya todos los dibujos y scripts.

### Cambiado
- `js/config.js` usa `self` en lugar de `window`, para que también lo pueda cargar el *service worker*.

## [1.3.0] - 2026-11-19

### Añadido
- **Inglés**:
  - traducción completa del juego y selector Español / English en Ajustes;
  - la primera vez se usa el idioma del navegador, y el cambio se aplica al momento, sin recargar.
- **Música por mundo**:
  - pistas distintas para el jardín, la noche, el cementerio, la supervivencia y los jefes;
  - en las grandes oleadas y con un jefe en pantalla se añade una capa más intensa.
- **Accesibilidad**, en Ajustes:
  - **modo daltónico**: cada tipo de pieza lleva su propio patrón de contorno y un símbolo;
  - **texto grande**;
  - **reducir animaciones**: sin sacudidas, sin rebotes y con menos partículas. Por defecto sigue la preferencia del sistema.
- **Teclas configurables**:
  - en Ajustes se pulsa la acción y después la tecla nueva;
  - si la tecla ya estaba en otra acción, se quita de allí y se avisa;
  - hay un botón para restablecer las teclas;
  - "Cómo jugar" muestra tus teclas actuales.
- **Mando**:
  - la cruceta o la palanca mueven y bajan la pieza;
  - A gira, B gira al revés, X suelta e Y guarda;
  - LB, RB y LT compran en la tienda, y Start pausa y reanuda;
  - un aviso indica cuándo se conecta o se desconecta un mando.
- **6 pruebas nuevas**, 71 en total, entre ellas una que comprueba que el español y el inglés tienen los mismos textos y marcadores.

### Corregido
- En el móvil, los nombres de la tienda ya no se parten a mitad de palabra.

## [1.2.0] - 2026-11-19

### Añadido
- **Guardar pieza (hold)**:
  - se guarda la pieza actual y se recupera más tarde, una vez por pieza;
  - funciona con la tecla C o Mayús, con el botón táctil ⇄, deslizando hacia arriba o tocando el recuadro "Guardada";
  - también sirve con las piezas compradas en la tienda.
- **Dificultad: fácil, normal y difícil**:
  - se elige antes de cada nivel;
  - cambia la velocidad de caída, la vida y la velocidad de los zombies, y los cerebros que ganas;
  - los récords de los niveles y de supervivencia se guardan por separado para cada dificultad. Los de la v1.0 y la v1.1 cuentan como dificultad normal.
- **Reto diario**:
  - cada fecha genera un nivel con su mundo, sus oleadas y sus piezas, igual para todos los jugadores;
  - cada día tiene una regla especial: solo minas y muros, sin rodillos, zombies rápidos, lluvia de cerebros, niebla total o llega el jefe;
  - se guardan el récord del día, la racha de días seguidos y la mejor racha;
  - se juega siempre en dificultad normal, con todas las defensas y sin mejoras del cobertizo.
- **7 pruebas nuevas**, 65 en total.

### Corregido
- En el móvil, el botón "Megabomba" de la tienda ya no se monta sobre los botones del panel.

## [1.1.0] - 2026-11-19

### Añadido
- **Pantalla de ajustes**, en el menú y en la pausa:
  - volumen de la música y de los efectos por separado;
  - calidad gráfica: automática, alta o baja;
  - sacudidas de pantalla, que se pueden activar o desactivar;
  - contador de FPS.
- **Estadísticas del jugador**:
  - tiempo jugado, partidas y niveles ganados;
  - líneas por tipo (sencillas, dobles, triples y cuádruples) y mejor combo;
  - zombies derrotados por tipo.
- **Exportar e importar la partida**: un código para copiar y pegar, o un archivo `.json`. Sirve para pasar el progreso a otro dispositivo o navegador, y comprueba que la copia esté completa y sin modificar.
- **Versión visible** en el menú principal.
- **Pruebas automáticas en GitHub Actions**: se ejecutan en cada subida, en un Chromium sin ventana.
- **8 pruebas nuevas**, 58 en total.

### Cambiado
- Los botones de sonido y música del menú y de la pausa se sustituyen por el botón **Ajustes**.

## [1.0.0] - 2026-11-19

### Añadido
- **Primera versión jugable**: las piezas que caen se convierten en defensas contra los zombies.
- **8 defensas**, que se desbloquean nivel a nivel y se asignan a cada pieza antes de jugar.
- **9 tipos de zombie**, incluidos el gigante y el rey gigante.
- **10 niveles en 2 mundos**: El jardín y La noche en el cementerio, con lápidas y niebla.
- **Progresión**: tutorial, barra de oleadas, rodillos de jardín, combos, cobertizo de mejoras, 13 logros y almanaque.
- **Modo supervivencia** con oleadas infinitas.
- **Presentación**: estilo cartoon con dibujos SVG originales, sonido y música con Web Audio, controles táctiles y pantalla completa.
- **Pruebas automáticas** en `tests.html`.

[1.5.3]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.5.2...v1.5.3
[1.5.2]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.5.1...v1.5.2
[1.5.1]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/ComarcaDev/block-of-the-dead/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ComarcaDev/block-of-the-dead/releases/tag/v1.0.0
