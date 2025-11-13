<template>
  <div class="min-h-screen bg-[var(--bg)] text-[var(--text)]">
    <Navbar />
    <div class="h-16"></div>

    <router-view v-slot="{ Component }">
      <Motion
        :initial="{ opacity: 0, y: 8 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.35 }"
        class="max-w-6xl mx-auto px-4 py-6"
      >
        <component :is="Component" />
      </Motion>
    </router-view>
  </div>
</template>

<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import { Motion } from '@oku-ui/motion'
</script>
