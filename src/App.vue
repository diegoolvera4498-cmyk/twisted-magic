<template>
  <div id="app">
    <Particles id="tsparticles" class="particles" :options="particlesOptions" />

    <div class="lights"></div>

    <div class="overlay">
      <div class="title">TWISTED MAGIC</div>

      <ElementSymbols />
      <p style="margin-top:1.2rem;color:rgba(255,255,255,0.65);font-size:0.95rem">
        Próximamente...
      </p>
    </div>
  </div>
</template>

<script setup>
import ElementSymbols from './components/ElementSymbols.vue'
import { reactive } from 'vue'

const particlesOptions = reactive({
  background: { color: { value: "#05030a" } },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" }
    },
    modes: {
      repulse: { distance: 120, duration: 0.4 },
      push: { quantity: 4 }
    }
  },
  particles: {
    number: { value: 60, density: { enable: true, area: 800 } },
    color: { value: ["#4fb6ff", "#49d1ff", "#7af0e6"] },
    shape: { type: "circle" },
    opacity: { value: 0.78, random: { enable: true, minimumValue: 0.3 } },
    size: { value: { min: 1, max: 4 } },
    move: { enable: true, speed: 0.8, direction: "none", outModes: { default: "out" } }
  },
  detectRetina: true
})
</script>

<style scoped>
/* No agregar aquí demasiado; estilos generales en styles.css */
</style>