<!-- src/pages/About.vue -->
<template>
    <div class="max-w-4xl mx-auto space-y-6">
        <div class="flex items-center justify-between">
            <h1 class="text-3xl font-bold">Sobre — Ameaças e objetivos da plataforma</h1>
            <router-link to="/" class="text-blue-600 hover:underline">Home</router-link>
        </div>

        <section class="bg-white p-6 rounded shadow">
            <h2 class="text-xl font-semibold mb-2">Objetivo</h2>
            <p class="text-gray-700 mb-4">
                Esta plataforma serve para demonstrar visualmente e de forma segura como as principais ameaças
                à segurança da informação acontecem. Todo comportamento é simulado; não execute código malicioso.
            </p>

            <h3 class="font-semibold mt-4">Malware</h3>
            <p class="text-gray-600 mb-2">Trojans, worms e ransomwares — a página de malware mostra cenários
                controlados.</p>

            <h3 class="font-semibold mt-4">Phishing / Engenharia Social</h3>
            <p class="text-gray-600 mb-2">Simulações de e-mails falsos, páginas de phishing e táticas de pretexting.</p>

            <h3 class="font-semibold mt-4">DDoS</h3>
            <p class="text-gray-600 mb-2">Visualização do impacto de requisições simultâneas sobre um servidor
                (simulado).</p>

            <div class="mt-6 grid md:grid-cols-3 gap-3">
                <button @click="$router.push('/simulator/malware')" class="px-3 py-2 bg-blue-600 text-white rounded">Ir
                    para Malware</button>
                <button @click="$router.push('/simulator/phishing')" class="px-3 py-2 bg-blue-600 text-white rounded">Ir
                    para Phishing</button>
                <button @click="$router.push('/simulator/ddos')" class="px-3 py-2 bg-blue-600 text-white rounded">Ir
                    para DDoS</button>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
</script>
