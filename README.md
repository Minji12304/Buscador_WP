BUSCADOR DE SERVICIOS POR PABELLÓN — v1.1.1
============================================

QUÉ HACE
Un buscador con sugerencias mientras se escribe, botones de búsqueda rápida
(chips) y filtro de las cards de la página de servicios (pestañas de Kadence:
Pabellón Azul / Amarillo / Naranja). Al elegir una sugerencia se abre el pop-up
de la card correspondiente.


1) ACTIVARLO
----------------------------------------------
a. Plugins > Añadir nuevo > Subir plugin > Instalar > Activar.
b. Agrega un bloque "Shortcode" con:
       [buscador_servicios]


2) OPCIONES DEL SHORTCODE (todas opcionales)
--------------------------------------------
[buscador_servicios
   placeholder="¿Qué servicio, especialidad o procedimiento estás buscando?"
   chips="Urgencias,Cirugía,Imágenes diagnósticas,Laboratorio,Cardiología,Chequeo ejecutivo"
   abrir_popup="no"
   sinonimos="tomografia=tac,escaner;uci=cuidado intensivo"]

- placeholder: texto del campo.
- chips: los botones de búsqueda rápida, separados por comas.
- abrir_popup="no": al elegir una sugerencia NO abre el pop-up (por defecto sí).
- sinonimos: palabras extra por las que también se encuentra algo.
  Formato  palabra-de-la-card=alias,alias ; otra=alias


3) REQUISITOS DE LA PÁGINA
--------------------------
- Las cards deben estar en pestañas de Kadence y su lista de opciones debe tener
  la clase  lista-servicios.
- Para que al elegir una sugerencia se abra el pop-up, la card debe tener la
  clase  popmake-ID  (la de Popup Maker, p. ej. popmake-1234) en su botón o
  enlace "Ver servicio". Si no la tiene, el buscador intenta enlazarla por el
  título del pop-up.


4) QUÉ SE BUSCA DENTRO DE LOS POP-UPS
-------------------------------------
El contenido de los pop-ups está escrito a mano en el archivo
   assets/buscador.js   (lista DETALLES, al inicio del archivo)
para que la búsqueda no dependa de cómo cargue Popup Maker. Ya incluye
Pabellón Azul y Pabellón Naranja.

Para cambiar algo: Plugins > Editor de archivos del plugin (o desde el hosting),
abre buscador.js y edita la lista DETALLES. Cada card es un bloque:

  { pab: 'azul', card: 'Imágenes diagnósticas', grupos: [
      ['Imágenes diagnósticas', [ 'Rayos X', 'Mamografía', ['Holter','Cardiología'] ]]
  ] },

  - pab:   'azul' | 'amarillo' | 'naranja'
  - card:  el título de la card, como se ve en la página.
  - grupos: [ ['Nombre del grupo', [opciones]] ]
  - cada opción es un texto, o ['texto', 'palabra extra por la que también se busca'].
  - texto: 'descripción...' (opcional) para que la descripción de la card también se busque.

Las cards que NO estén en DETALLES se siguen leyendo
directamente del pop-up. Cuando tengas su información, agrégala igual que las demás.

Después de editar el archivo, vacía la caché y recarga con Ctrl+F5. Si sube la
versión del plugin (cabecera de buscador-servicios.php y KC_BUSCADOR_VERSION),
el navegador descarga el archivo nuevo sin problemas.


5) REVISAR QUE TODO ESTÁ ENLAZADO
---------------------------------
Abre la página de servicios con  ?kcdebug=1  al final de la dirección y mira la
consola del navegador (F12 > Consola). Verás una tabla con cada card: el pop-up
que encontró y si sus opciones vienen de DETALLES o se leen del pop-up. Si una
card sale "no encontrado" no se abrirá su pop-up (revisa la clase popmake-ID).


6) ESTILOS
----------
assets/buscador.css (incluye la versión responsive: escritorio 1280, tablet 700,
móvil 320). La tipografía (Red Hat Display) y el color se cambian arriba del
archivo; el azul toma el color 1 de la paleta de Kadence.
