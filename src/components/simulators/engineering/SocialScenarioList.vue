<!-- src/components/simulators/engineering/SpearPhishScenario.vue -->
<template>
    <div class="space-y-4">
        <div class="p-4 rounded bg-[var(--surface)] text-[var(--text)]">
            <p>Exemplo de spear phishing: e-mail com informação pessoal (ex.: nome do chefe).</p>
            <p class="text-[var(--muted)] mt-2">Leia o e-mail e marque os sinais de alerta que identificar.</p>
        </div>

        <div class="p-4 bg-[var(--surface-light)] rounded">
            <label class="block mb-2 text-[var(--muted)]">Selecione sinais encontrados:</label>
            <div class="flex flex-col gap-2">
                <label class="flex items-center gap-2">
                    <input type="checkbox" v-model="checks.domain" />
                    <span>Domínio suspeito</span>
                </label>
                <label class="flex items-center gap-2">
                    <input type="checkbox" v-model="checks.urgency" />
                    <span>Tom de urgência/ameaça</span>
                </label>
                <label class="flex items-center gap-2">
                    <input type="checkbox" v-model="checks.link" />
                    <span>Link que não bate com o domínio</span>
                </label>
            </div>
        </div>

        <div class="mt-3">
            <button @click="evaluate" class="px-3 py-2 rounded bg-[var(--primary)] text-black">Avaliar</button>
            <div v-if="feedback" class="mt-3 p-3 rounded bg-white text-black">{{ feedback }}</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
const checks = reactive({ domain: false, urgency: false, link: false })
const feedback = ref('')

function evaluate() {
    const score = (checks.domain ? 1 : 0) + (checks.urgency ? 1 : 0) + (checks.link ? 1 : 0)
    if (score >= 2) feedback.value = 'Boa identificação dos sinais — discuta os próximos passos para mitigar.'
    else feedback.value = 'Poucos sinais marcados — peça para revisar o e-mail e identificar mais indícios.'
}
</script>
