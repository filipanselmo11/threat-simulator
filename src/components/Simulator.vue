<template>
  <div class="bg-white p-6 rounded-lg shadow">
    <component
      :is="currentComponent"
      v-if="currentComponent"
      class="block"
    />

    <div v-else class="text-gray-600">
      Simulação não encontrada.
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, type DefineComponent } from 'vue'

// Props (opcional, rota pode não enviar)
const props = defineProps<{ threatId?: string }>()

// Guarda o componente carregado dinamicamente
const currentComponent = ref<DefineComponent | null>(null)

/**
 * Map de loaders. 'as const' mantém as chaves literais
 * e permite usar 'keyof typeof map' de forma segura.
 */
const map = {
  malware: () => import('./simulators/MalwarePage.vue'),
  engineering: () => import('./simulators/EngineeringSimulator.vue'),
  phishing: () => import('./simulators/PhishingSimulator.vue'),
  ddos: () => import('./simulators/DdosSimulator.vue'),
} as const

type MapType = typeof map
type SimulatorKey = keyof MapType // 'malware' | 'engineering' | 'phishing' | 'ddos'

/**
 * Carrega o simulador correspondente ao id.
 * Faz verificação de chave pra satisfazer o TS.
 */
async function loadSimulator(id?: string) {
  if (!id) {
    currentComponent.value = null
    return
  }

  // Narrowing: checa se `id` é uma chave válida do map
  if (!isSimulatorKey(id)) {
    currentComponent.value = null
    return
  }

  const loader = map[id] as () => Promise<{ default: DefineComponent }>
  const module = await loader()
  currentComponent.value = module?.default ?? null
}

/** Type guard para garantir que 'id' é uma chave válida */
function isSimulatorKey(k: string): k is SimulatorKey {
  return Object.prototype.hasOwnProperty.call(map, k)
}

// Carrega na montagem inicial e quando o prop mudar
onMounted(() => loadSimulator(props.threatId))
watch(() => props.threatId, (newId) => loadSimulator(newId))
</script>
