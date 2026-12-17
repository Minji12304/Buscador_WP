<?php
/**
 * Plugin Name: Buscador de servicios por pabellón
 * Description: Buscador con sugerencias, chips y filtros para la página de servicios (cards por pabellón en pestañas de Kadence). También busca dentro de los pop-ups de Popup Maker. Uso: [buscador_servicios]
 * Version: 1.1.1
 * Text Domain: buscador-servicios
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'KC_BUSCADOR_VERSION', '1.1.1' );

/** Carga el CSS y el JS del buscador (archivos propios, WordPress no los modifica). */
function kc_buscador_assets() {
	$url = plugin_dir_url( __FILE__ );
	wp_enqueue_style( 'kc-buscador', $url . 'assets/buscador.css', array(), KC_BUSCADOR_VERSION );
	wp_enqueue_script( 'kc-buscador', $url . 'assets/buscador.js', array(), KC_BUSCADOR_VERSION, true );
}

add_action(
	'wp_enqueue_scripts',
	function () {
		$post = get_post();
		if ( $post && has_shortcode( $post->post_content, 'buscador_servicios' ) ) {
			kc_buscador_assets();
		}
	}
);

/**
 * [buscador_servicios]
 * Opciones (todas opcionales):
 *   placeholder="Texto del campo"
 *   chips="Urgencias,Cirugía,Laboratorio"   (lista separada por comas)
 *   abrir_popup="no"                        (no abrir el pop-up al elegir una sugerencia)
 *   sinonimos="tomografia=tac,escaner;uci=cuidado intensivo"   (sinónimos extra: clave=alias,alias; separados por ;)
 */
function kc_buscador_shortcode( $atts ) {
	$atts = shortcode_atts(
		array(
			'placeholder' => '¿Qué servicio, especialidad o procedimiento estás buscando?',
			'chips'       => 'Urgencias,Cirugía,Imágenes diagnósticas,Laboratorio,Cardiología,Chequeo ejecutivo',
			'abrir_popup' => 'si',
			'sinonimos'   => '',
		),
		$atts,
		'buscador_servicios'
	);

	kc_buscador_assets(); // por si el shortcode está en una plantilla y no en el contenido
	$chips  = array_filter( array_map( 'trim', explode( ',', $atts['chips'] ) ) );
	$abrir  = in_array( strtolower( $atts['abrir_popup'] ), array( 'no', '0', 'false' ), true ) ? '0' : '1';

	ob_start();
	?>
<div class="kc-buscador" data-abrir-popup="<?php echo esc_attr( $abrir ); ?>" data-sinonimos="<?php echo esc_attr( $atts['sinonimos'] ); ?>">
  <form id="kc-form" class="kc-form" onsubmit="return false;" role="search" autocomplete="off" novalidate>
    <div class="kc-campo">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input id="kc-q" class="kc-input" type="search" enterkeyhint="search"
             role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="kc-sug"
             placeholder="<?php echo esc_attr( $atts['placeholder'] ); ?>"
             aria-label="Buscar servicios, especialidades o procedimientos">
      <button type="button" id="kc-limpiar" class="kc-limpiar" aria-label="Limpiar búsqueda" hidden>&times;</button>
      <ul id="kc-sug" class="kc-sug" role="listbox" aria-label="Sugerencias" hidden></ul>
    </div>
    <button type="submit" class="kc-btn">Buscar</button>
  </form>

    <div class="kc-chips" role="group" aria-label="Búsquedas rápidas">
    <?php foreach ( $chips as $chip ) : ?>
    <button type="button" class="kc-chip" aria-pressed="false"><?php echo esc_html( $chip ); ?></button>
    <?php endforeach; ?>
  </div>
</div>
	<?php
	return ob_get_clean();
}
add_shortcode( 'buscador_servicios', 'kc_buscador_shortcode' );
