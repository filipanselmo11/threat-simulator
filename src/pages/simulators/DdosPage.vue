<template>
  <div class="space-y-6 p-4 max-w-6xl mx-auto">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-[var(--primary)]">DDoS — Simulação</h2>
      <router-link to="/" class="text-[var(--primary-light)] hover:underline">⬅ Voltar</router-link>
    </div>

    <div class="bg-[var(--surface)] p-6 rounded-xl shadow text-[var(--text)]">
      <p class="text-[var(--muted)] mb-4">Use o painel para simular requisições simultâneas e veja o gráfico reagir.</p>

      <div class="grid md:grid-cols-3 gap-4">
        <div class="md:col-span-2">
          <DdosChart ref="chartRef" />
        </div>

        <div class="p-4 border rounded bg-[var(--surface-light)]">
          <h4 class="font-semibold mb-3 text-[var(--primary)]">Painel</h4>
          <p class="text-[var(--muted)] mb-3">Número de bots a disparar:</p>
          <input v-model.number="bots" type="range" min="1" max="200" class="w-full" />
          <div class="mt-3 flex gap-2">
            <button @click="attack" class="px-3 py-2 bg-[var(--primary)] text-black rounded">Iniciar ataque</button>
            <button @click="reset" class="px-3 py-2 border rounded border-[var(--primary)] text-[var(--primary)]">Reset</button>
          </div>
          <p class="text-[var(--muted)] text-sm mt-3">Bots: {{ bots }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import DdosChart from '../../components/simulators/ddos/DdosChart.vue'

const bots = ref(10)
const chartRef = ref<any>(null)

function attack() {
  chartRef.value?.pushLoadPoint(bots.value * (Math.floor(Math.random() * 5) + 1))
}

function reset() { chartRef.value?.reset() }
</script>
