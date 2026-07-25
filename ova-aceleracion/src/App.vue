<template>
  <div id="app-container">
    <!-- 1. MODAL DE LOGIN (Si no se ha ingresado nombre) -->
    <div v-if="!gameStore.usuario" class="login-overlay">
      <div class="login-card">
        <div class="sena-badge">OVA SENA</div>
        <h2>¡Bienvenido al OVA de Física!</h2>
        <p>Aprende, experimenta y domina el concepto de <strong>Aceleración</strong>.</p>

        <form @submit.prevent="ingresarUsuario" class="login-form">
          <label for="nombre-input">Ingresa tu Nombre Completo:</label>
          <input 
            id="nombre-input"
            type="text" 
            v-model="nombreTemp" 
            placeholder="Ej. Jefferson Zambrano" 
            required 
            autocomplete="off"
          />
          <button type="submit" class="btn-ingresar">Ingresar al OVA 🚀</button>
        </form>
      </div>
    </div>

    <!-- 2. LAYOUT PRINCIPAL (Cuando ya hay sesión iniciada) -->
    <div v-else class="layout-main">
      <!-- HUD / Encabezado Superior Fijo -->
      <header class="hud-header">
        <div class="brand">
          <span class="logo-sena">OVA SENA</span>
          <span class="titulo-ova">FÍSICA: ACELERACIÓN</span>
        </div>

        <!-- Barra de Navegación entre Niveles -->
        <nav class="nav-niveles">
          <button 
            v-for="num in 4" 
            :key="num"
            class="btn-nivel"
            :class="{ 
              'active': gameStore.nivelActual === num, 
              'bloqueado': !gameStore.esNivelDesbloqueado(num) 
            }"
            :disabled="!gameStore.esNivelDesbloqueado(num)"
            @click="irANivel(num)"
          >
            <span v-if="gameStore.esNivelDesbloqueado(num)">Nivel {{ num }}</span>
            <span v-else>🔒 Nivel {{ num }}</span>
          </button>
        </nav>

        <!-- Panel del Usuario Logueado (Esquina Derecha) -->
        <div class="user-info">
          <div class="puntos-box" title="Monedas acumuladas">
            <span>🪙</span>
            <strong>{{ gameStore.puntos }} pts</strong>
          </div>
          
          <div class="avatar-box" title="Aprendiz conectado">
            <div class="avatar-circle">
              {{ obtenerIniciales(gameStore.usuario) }}
            </div>
            <span class="user-name">{{ gameStore.usuario }}</span>
          </div>
        </div>
      </header>

      <!-- Zona de Renderizado Dinámico según Vue Router -->
      <main class="view-container">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from './stores/useGameStore.js'

const gameStore = useGameStore()
const router = useRouter()
const nombreTemp = ref('')

// Guarda el usuario en Pinia y localStorage
const ingresarUsuario = () => {
  if (nombreTemp.value.trim() !== '') {
    gameStore.setUsuario(nombreTemp.value.trim())
  }
}

// Genera las iniciales para el avatar (ej: Jefferson Zambrano -> JZ)
const obtenerIniciales = (nombreCompleto) => {
  if (!nombreCompleto) return 'AP'
  const partes = nombreCompleto.trim().split(' ')
  if (partes.length >= 2) {
    return (partes[0][0] + partes[1][0]).toUpperCase()
  }
  return partes[0].substring(0, 2).toUpperCase()
}

// Navegación protegida con Router
const irANivel = (numNivel) => {
  if (gameStore.esNivelDesbloqueado(numNivel)) {
    router.push({ name: `Nivel${numNivel}` })
  }
}
</script>

<style scoped>
#app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-fondo, #f4f6f8);
}

/* Modal de Login */
.login-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 50, 77, 0.92);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.login-card {
  background: white;
  padding: 2.5rem;
  border-radius: 16px;
  max-width: 420px;
  width: 90%;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
  border-top: 6px solid var(--color-primario, #39a900);
}

.sena-badge {
  background: var(--color-primario, #39a900);
  color: white;
  display: inline-block;
  padding: 0.3rem 0.8rem;
  border-radius: 6px;
  font-weight: bold;
  font-size: 0.85rem;
  margin-bottom: 1rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
  text-align: left;
}

.login-form label {
  font-weight: 600;
  color: var(--color-texto, #1e293b);
  font-size: 0.9rem;
}

.login-form input {
  padding: 0.8rem 1rem;
  border: 2px solid #cbd5e1;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.login-form input:focus {
  border-color: var(--color-primario, #39a900);
}

.btn-ingresar {
  background: var(--color-primario, #39a900);
  color: white;
  border: none;
  padding: 0.9rem;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-ingresar:hover {
  background: #2d8500;
}

/* Encabezado HUD */
.layout-main {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.hud-header {
  background: var(--color-secundario, #00324d);
  color: white;
  padding: 0.8rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.logo-sena {
  background: var(--color-primario, #39a900);
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-weight: bold;
  font-size: 0.85rem;
}

.titulo-ova {
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.5px;
}

/* Menú de Niveles */
.nav-niveles {
  display: flex;
  gap: 0.5rem;
}

.btn-nivel {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.btn-nivel.active {
  background: var(--color-primario, #39a900);
  border-color: var(--color-primario, #39a900);
  font-weight: bold;
  box-shadow: 0 0 10px rgba(57, 169, 0, 0.4);
}

.btn-nivel.bloqueado {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Panel de Usuario */
.user-info {
  display: flex;
  align-items: center;
  gap: 1.2rem;
}

.puntos-box {
  background: rgba(255, 255, 255, 0.12);
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  color: var(--color-puntos, #facc15);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.95rem;
}

.avatar-box {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.avatar-circle {
  width: 38px;
  height: 38px;
  background: var(--color-primario, #39a900);
  color: white;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  font-size: 0.9rem;
  border: 2px solid white;
}

.user-name {
  font-weight: 600;
  font-size: 0.95rem;
  color: white;
}

.view-container {
  flex: 1;
  padding: 1.5rem;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}
</style>