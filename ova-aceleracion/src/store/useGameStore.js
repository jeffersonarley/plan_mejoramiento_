import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGameStore = defineStore('game', () => {
  // Estado
  const usuario = ref(localStorage.getItem('ova_usuario') || '')
  const nivelActual = ref(1)
  const nivelMaximoDesbloqueado = ref(1)
  const puntos = ref(0)

  // Acciones
  function setUsuario(nombre) {
    usuario.value = nombre
    localStorage.setItem('ova_usuario', nombre)
  }

  function desbloquearSiguienteNivel(nivelCompletado) {
    if (nivelCompletado >= nivelMaximoDesbloqueado.value && nivelMaximoDesbloqueado.value < 4) {
      nivelMaximoDesbloqueado.value = nivelCompletado + 1
    }
  }

  function sumarPuntos(cantidad) {
    puntos.value += cantidad
  }

  // Getters
  const esNivelDesbloqueado = computed(() => {
    return (numeroNivel) => numeroNivel <= nivelMaximoDesbloqueado.value
  })

  return {
    usuario,
    nivelActual,
    nivelMaximoDesbloqueado,
    puntos,
    setUsuario,
    desbloquearSiguienteNivel,
    sumarPuntos,
    esNivelDesbloqueado
  }
})