<!-- src/pages/Home.vue -->
<template>
  <div class="p-8 max-w-5xl mx-auto space-y-10">
    <h1 class="text-3xl font-bold text-center text-[var(--primary)]">Plataforma Interativa de Segurança da Informação</h1>
    <p class="text-center text-[var(--muted)] max-w-2xl mx-auto">
      Explore as simulações para entender como funcionam ataques reais de forma visual, interativa e segura.
    </p>

    <!-- Use md:grid-cols-2 lg:grid-cols-4 para ajustar a 4 cards em telas grandes -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">

      <!-- Malware -->
      <div
        class="rounded-xl bg-[var(--surface)] text-[var(--text)] shadow p-6 cursor-pointer hover:bg-[var(--surface-light)] transition"
        @click="$router.push('/simulator/malware')"
      >
        <h2 class="text-xl font-semibold mb-3 text-[var(--primary)]">Malware</h2>
        <p class="text-[var(--muted)] text-sm">Entenda como trojans, worms e ransomwares funcionam.</p>
      </div>

      <!-- Phishing -->
      <div
        class="rounded-xl bg-[var(--surface)] text-[var(--text)] shadow p-6 cursor-pointer hover:bg-[var(--surface-light)] transition"
        @click="$router.push('/simulator/phishing')"
      >
        <h2 class="text-xl font-semibold mb-3 text-[var(--primary)]">Phishing</h2>
        <p class="text-[var(--muted)] text-sm">Veja exemplos de e-mails suspeitos e landing pages falsas.</p>
      </div>

      <!-- DDoS -->
      <div
        class="rounded-xl bg-[var(--surface)] text-[var(--text)] shadow p-6 cursor-pointer hover:bg-[var(--surface-light)] transition"
        @click="$router.push('/simulator/ddos')"
      >
        <h2 class="text-xl font-semibold mb-3 text-[var(--primary)]">DDoS</h2>
        <p class="text-[var(--muted)] text-sm">Simule ataques distribuídos e visualize o impacto no servidor em tempo real.</p>
      </div>

      <!-- Engenharia Social (novo) -->
      <div
        class="rounded-xl bg-[var(--surface)] text-[var(--text)] shadow p-6 cursor-pointer hover:bg-[var(--surface-light)] transition"
        @click="$router.push('/simulator/engenharia-social')"
      >
        <h2 class="text-xl font-semibold mb-3 text-[var(--primary)]">Engenharia Social</h2>
        <p class="text-[var(--muted)] text-sm">Simulações de chamadas falsas, pretexting e spear phishing.</p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
</script>
