<template>
  <nav class="fixed top-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur border-b border-[var(--surface-light)] text-[var(--text)]">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="text-lg font-bold cursor-pointer hover:text-[var(--primary)]" @click="$router.push('/')">
          Threat Simulator
        </div>

        <div class="text-sm text-[var(--muted)]">
          <span v-for="(crumb, i) in crumbs" :key="i">
            <span v-if="i"> / </span>
            <button class="hover:underline" @click="navigateTo(crumb.route)">{{ crumb.label }}</button>
          </span>
        </div>
      </div>

      <!-- <div class="flex items-center gap-3">
        <button class="px-3 py-1 rounded border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-black transition" @click="$router.push('/about')">
          Sobre
        </button>
      </div> -->
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const crumbs = computed(() => {
  const list: Array<{ label: string; route: string }> = []
  list.push({ label: 'Home', route: '/' })
  if (route.meta?.title) list.push({ label: String(route.meta.title), route: route.path })
  else if (route.name) list.push({ label: String(route.name), route: route.path })
  return list
})

function navigateTo(path: string) { router.push(path) }
</script>

<style scoped>
nav { box-shadow: 0 1px 0 rgba(0,0,0,0.04); }
</style>
