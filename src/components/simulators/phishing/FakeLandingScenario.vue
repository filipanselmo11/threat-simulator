<template>
  <div class="p-4 rounded bg-[var(--surface)] text-[var(--text)]">
    <h4 class="font-semibold mb-2 text-[var(--primary)]">Landing Page Falsa (Simulada)</h4>
    <p class="text-[var(--muted)] mb-3">Página construída para coletar credenciais. Nunca insira dados reais.</p>

    <div class="mb-3">
      <label class="block text-sm mb-1 text-[var(--muted)]">Usuário</label>
      <input v-model="user" class="w-full p-2 rounded bg-[var(--surface-light)] text-[var(--text)] border border-[var(--surface)]" />
    </div>

    <div class="mb-3">
      <label class="block text-sm mb-1 text-[var(--muted)]">Senha</label>
      <input v-model="pass" type="password" class="w-full p-2 rounded bg-[var(--surface-light)] text-[var(--text)] border border-[var(--surface)]" />
    </div>

    <div class="flex gap-2">
      <button @click="submit" class="px-3 py-1 bg-[var(--primary)] text-black rounded">Enviar</button>
      <button @click="explain" class="px-3 py-1 border rounded border-[var(--primary)] text-[var(--primary)]">Por que é phishing?</button>
    </div>

    <div v-if="hint" class="mt-3 p-3 bg-white text-black rounded">
      <p>Essa página é falsa: verifique URL, certificado e solicitação de credenciais inesperadas.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const user = ref('')
const pass = ref('')
const hint = ref(false)

function submit() { alert('Credenciais enviadas (simulado). Em sala, discutir implicações.'); user.value=''; pass.value='' }
function explain() { hint.value = !hint.value }
</script>
