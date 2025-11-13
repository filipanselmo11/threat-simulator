<template>
  <div class="space-y-6 p-4 max-w-6xl mx-auto">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold text-[var(--primary)]">Phishing — Exemplos</h2>
      <router-link to="/" class="text-[var(--primary-light)] hover:underline">⬅ Voltar</router-link>
    </div>

    <div class="grid md:grid-cols-2 gap-6">
      <div><EmailExample /></div>
      <div><FakeLandingScenario /></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import EmailExample from '../../components/simulators/phishing/EmailExample.vue'
import FakeLandingScenario from '../../components/simulators/phishing/FakeLandingScenario.vue'
</script>
