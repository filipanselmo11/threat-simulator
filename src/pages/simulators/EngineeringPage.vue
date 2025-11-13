<!-- src/pages/simulators/EngineeringPage.vue -->
<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-[var(--primary)]">Engenharia Social</h2>
      <router-link to="/" class="text-[var(--primary)-light] hover:underline">⬅ Voltar</router-link>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <!-- menu lateral -->
      <aside class="md:col-span-1 bg-[var(--surface)] text-[var(--text)] rounded-xl shadow p-4">
        <h3 class="font-semibold mb-3 text-[var(--primary)]">Exemplos</h3>
        <ul class="space-y-2">
          <li>
            <button
              @click="select('call')"
              :class="btnClass('call')"
              class="w-full text-left px-3 py-2 rounded transition"
            >
              Chamada falsa
            </button>
          </li>

          <li>
            <button
              @click="select('pretext')"
              :class="btnClass('pretext')"
              class="w-full text-left px-3 py-2 rounded transition"
            >
              Pretexting
            </button>
          </li>

          <li>
            <button
              @click="select('phish')"
              :class="btnClass('phish')"
              class="w-full text-left px-3 py-2 rounded transition"
            >
              Spear Phishing
            </button>
          </li>
        </ul>

        <div class="mt-6 text-sm text-[var(--muted)]">
          <p class="mb-2 font-semibold">Dica do instrutor</p>
          <p>Peça aos alunos para identificarem sinais de manipulação em cada cenário e justificar a resposta.</p>
        </div>
      </aside>

      <!-- área principal -->
      <main class="md:col-span-2">
        <div class="bg-[var(--surface-light)] text-[var(--text)] p-6 rounded-xl shadow min-h-[320px]">
          <h3 class="text-lg font-semibold mb-2">{{ currentTitle }}</h3>
          <p class="text-sm text-[var(--muted)] mb-4">{{ currentDesc }}</p>

          <!-- animação de entrada via Motion -->
          <Motion :initial="{ opacity: 0, y: 8 }" :animate="{ opacity: 1, y: 0 }" :transition="{ duration: 0.35 }">
            <component :is="currentComponent" />
          </Motion>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue'

type Scenario = 'call' | 'pretext' | 'phish'
const selected = ref<Scenario>('call')

const meta = {
  call: { title: 'Chamada falsa', desc: 'Simula um atacante ligando e se passando por suporte para extrair informações.' },
  pretext: { title: 'Pretexting', desc: 'Criação de um pretexto (história) para ganhar confiança e obter dados sensíveis.' },
  phish: { title: 'Spear Phishing', desc: 'E-mails dirigidos e personalizados para um alvo específico.' }
} as const

// carregamento lazy dos componentes de cenário (placeholders incluídos)
const map = {
  call: defineAsyncComponent(() => import('../../components/simulators/engineering/PhishingCallScenario.vue')),
  pretext: defineAsyncComponent(() => import('../../components/simulators/engineering/PretextingScenario.vue')),
  phish: defineAsyncComponent(() => import('../../components/simulators/engineering/SpearPhishScenario.vue')),
} as const

const currentComponent = ref<any>(map[selected.value])

function select(s: Scenario) {
  selected.value = s
  currentComponent.value = map[s]
}

function btnClass(s: Scenario) {
  return selected.value === s
    ? 'bg-[var(--primary)] text-black'
    : 'bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-light)]'
}

const currentTitle = computed(() => meta[selected.value].title)
const currentDesc = computed(() => meta[selected.value].desc)
</script>
