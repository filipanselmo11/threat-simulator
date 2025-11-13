<!-- src/components/simulators/engineering/PretextingScenario.vue -->
<template>
    <div class="space-y-4">
        <div class="p-4 rounded bg-[var(--surface)] text-[var(--text)]">
            <p>Pretexting: o atacante cria uma história para ganhar sua confiança.</p>
            <p class="mt-2 text-[var(--muted)]">Exemplo: o atacante diz que precisa confirmar dados para uma entrega
                urgente.</p>
        </div>

        <div class="p-4 bg-[var(--surface-light)] rounded">
            <label class="block mb-2 text-[var(--muted)]">Você confere o pedido e fornece o dado?</label>
            <div class="flex gap-2">
                <button @click="choose(true)" class="px-3 py-2 rounded bg-[var(--primary)] text-black">Sim,
                    forneço</button>
                <button @click="choose(false)"
                    class="px-3 py-2 rounded border border-[var(--primary)] text-[var(--primary)]">Não,
                    verifico</button>
            </div>
        </div>

        <div v-if="result !== null" class="p-3 rounded bg-white text-black">
            <p v-if="result">Você forneceu dados — risco de exposição. Discuta com a turma por que isso ocorreu.</p>
            <p v-else>Ótimo: você verificou a fonte antes de compartilhar dados.</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const result = ref<boolean | null>(null)

function choose(give: boolean) {
    result.value = give
}
</script>
