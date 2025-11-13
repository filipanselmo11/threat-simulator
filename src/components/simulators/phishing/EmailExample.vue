<template>
  <div class="p-4 rounded bg-[var(--surface)] text-[var(--text)]">
    <h4 class="font-semibold mb-2 text-[var(--primary)]">E-mail suspeito</h4>
    <p><strong>From:</strong> suporte@banco-oficial-urgent.com</p>
    <p><strong>Assunto:</strong> Atualize sua conta agora</p>
    <p class="mt-2 text-[var(--muted)] text-sm">Olá, clique no link abaixo para atualizar sua conta e evitar bloqueio.</p>

    <div class="mt-4 flex gap-2">
      <button @click="openLink" class="px-3 py-1 bg-[var(--primary)] text-black rounded">Abrir link</button>
      <button @click="inspect" class="px-3 py-1 border rounded border-[var(--primary)] text-[var(--primary)]">Inspecionar link</button>
    </div>

    <div v-if="showInspect" class="mt-3 p-3 bg-[var(--surface-light)] rounded text-[var(--muted)] text-sm">
      <p><strong>URL real:</strong> https://malicious.example.com/login?ref=abc</p>
      <p>Dica: domínio diferente do banco oficial; erros de digitação no texto.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const showInspect = ref(false)

function openLink() { alert('Abrindo landing page simulada (não real).') }
function inspect() { showInspect.value = !showInspect.value }
</script>
