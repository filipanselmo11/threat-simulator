<!-- src/components/simulators/engineering/PhishingCallScenario.vue -->
<template>
    <div class="space-y-4">
        <div class="p-4 rounded bg-[var(--surface)]">
            <p class="text-[var(--text)]">
                Simulação de uma ligação onde o atacante tenta se passar pelo suporte. Escolha uma resposta:
            </p>
            <div class="mt-3 flex gap-2">
                <button @click="reply('help')" class="px-3 py-2 rounded bg-[var(--primary)] text-black">Fornecer
                    ajuda</button>
                <button @click="reply('verify')"
                    class="px-3 py-2 rounded border border-[var(--primary)] text-[var(--primary)]">Pedir
                    verificação</button>
                <button @click="reply('hang')"
                    class="px-3 py-2 rounded bg-[var(--surface-light)] text-[var(--text)]">Desligar</button>
            </div>
        </div>

        <div v-if="log.length" class="p-3 rounded bg-[var(--surface-light)] text-[var(--text)]">
            <p class="font-semibold mb-2">Registro</p>
            <ul class="list-disc pl-5 text-[var(--muted)]">
                <li v-for="(l, i) in log" :key="i">{{ l }}</li>
            </ul>
        </div>

        <div v-if="score !== null" class="mt-2 p-3 rounded bg-white text-black">
            <strong>Feedback:</strong> {{ scoreMsg }}
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
const log = ref<string[]>([])
const score = ref<number | null>(null)

function reply(action: 'help' | 'verify' | 'hang') {
    if (action === 'help') {
        log.value.push('Você forneceu informações sem verificar — vulnerável.')
        score.value = 0
    } else if (action === 'verify') {
        log.value.push('Você pediu verificação — bom procedimento.')
        score.value = 1
    } else {
        log.value.push('Você encerrou a chamada — seguro.')
        score.value = 1
    }
}

const scoreMsg = computed(() => {
    if (score.value === null) return 'Sem ação ainda.'
    return score.value === 1 ? 'Boa prática: atitude segura.' : 'Risco: reveja procedimentos de verificação.'
})
</script>
