<template>
  <div class="symbols">
    <!-- Tierra (triangulo invertido con línea) -->
    <div class="symbol earth" title="Tierra">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
        <polygon points="50,28 74,68 26,68" fill="none" stroke="#fff" stroke-width="3" transform="translate(0,4) rotate(180 50 50)"/>
        <line x1="30" y1="64" x2="70" y2="64" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </div>

    <!-- Aire (triángulo con línea interior) -->
    <div class="symbol air" title="Aire">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
        <polygon points="50,26 78,72 22,72" fill="none" stroke="#fff" stroke-width="3"/>
        <line x1="22" y1="36" x2="78" y2="36" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      </svg>
    </div>

    <!-- Agua (triángulo invertido simple) -->
    <div class="symbol water" title="Agua">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3" transform="rotate (180 50 50)"/>
        <polygon points="50,28 74,68 26,68" fill="none" stroke="#fff" stroke-width="3"/>
      </svg>
    </div>

    <!-- Fuego (triángulo normal) -->
    <div class="symbol fire" title="Fuego">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
        <polygon points="50,24 80,72 20,72" fill="none" stroke="#fff" stroke-width="3"/>
      </svg>
    </div>
  </div>
</template>

<script setup>
// componente simple, todo visual
</script>

<style scoped>
/* si quieres ajustar algo local, pero estilos principales están en styles.css */
</style>