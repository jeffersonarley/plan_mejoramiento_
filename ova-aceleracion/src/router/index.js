import { createRouter, createWebHistory } from 'vue-router'
import { useGameStore } from '../stores/useGameStore.js'

import Step1Introduccion from '../views/Step1Introduccion.vue'
import Step2Contenidos from '../views/Step2Contenidos.vue'
import Step3Actividad from '../views/Step3Actividad.vue'
import Step4Evaluacion from '../views/Step4Evaluacion.vue'

const routes = [
  {
    path: '/',
    redirect: '/nivel-1'
  },
  {
    path: '/nivel-1',
    name: 'Nivel1',
    component: Step1Introduccion,
    meta: { nivel: 1 }
  },
  {
    path: '/nivel-2',
    name: 'Nivel2',
    component: Step2Contenidos,
    meta: { nivel: 2 }
  },
  {
    path: '/nivel-3',
    name: 'Nivel3',
    component: Step3Actividad,
    meta: { nivel: 3 }
  },
  {
    path: '/nivel-4',
    name: 'Nivel4',
    component: Step4Evaluacion,
    meta: { nivel: 4 }
  },
  // Ruta comodín para redirigir cualquier URL desconocida
  {
    path: '/:pathMatch(.*)*',
    redirect: '/nivel-1'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guardia de seguridad para los niveles con candado
router.beforeEach((to, from, next) => {
  const gameStore = useGameStore()
  const nivelDestino = to.meta.nivel

  // Si intenta ir a un nivel superior al que tiene desbloqueado
  if (nivelDestino && !gameStore.esNivelDesbloqueado(nivelDestino)) {
    // Redirige al máximo nivel al que tiene acceso actualmente
    next({ name: `Nivel${gameStore.nivelMaximoDesbloqueado}` })
  } else {
    // Si tiene permiso, actualiza el nivel activo en la tienda y continua
    if (nivelDestino) gameStore.nivelActual = nivelDestino
    next()
  }
})

export default router