<template>
    <div class="bg-[var(--surface)] text-[var(--text)] rounded-xl p-6 shadow">
        <h2 class="text-lg font-semibold">
            {{ threat.title }}
        </h2>
        <p class="text-sm text-gray-600 mt-2">
            {{ threat.description }}
        </p>

        <div class="mt-4">
            <router-link :to="`/simulator/${threat.id}`"
                class="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                Acessar Simulação
            </router-link>
        </div>
    </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue';

defineProps({
    threat: {
        type: Object,
        required: true
    }
})

</script>