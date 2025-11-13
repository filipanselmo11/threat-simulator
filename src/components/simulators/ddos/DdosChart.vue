<template>
  <div>
    <canvas ref="canvasRef" class="w-full h-64"></canvas>
    <div class="mt-3 text-sm text-[var(--muted)]">Últimos {{ labels.length }} pontos</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Filler
} from 'chart.js'

Chart.register(LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, Filler)

const canvasRef = ref<HTMLCanvasElement | null>(null)
let chart: Chart<'line', number[], string> | null = null

const labels: string[] = []
const dataPoints: number[] = []

function buildChart() {
  if (!canvasRef.value) return
  chart = new Chart(canvasRef.value.getContext('2d')!, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Requests / s',
          data: dataPoints,
          fill: true,
          tension: 0.3,
          backgroundColor: 'rgba(255,195,0,0.12)',
          borderColor: 'rgba(255,195,0,0.95)',
          pointBackgroundColor: 'rgba(255,195,0,0.95)',
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 300 },
      scales: {
        y: { beginAtZero: true, max: 10000 }
      }
    }
  })
}

onMounted(() => {
  for (let i = 0; i < 8; i++) {
    labels.push(`${i}s`)
    dataPoints.push(Math.floor(Math.random() * 50) + 5)
  }
  buildChart()
})

function pushLoadPoint(value: number) {
  if (labels.length > 20) { labels.shift(); dataPoints.shift() }
  const prev = labels[labels.length - 1] ?? '0s'          // garante string
  const nextLabel = `${parseInt(prev) + 1}s`
  labels.push(nextLabel)
  dataPoints.push(value)
  chart?.update()
}

function reset() {
  labels.length = 0
  dataPoints.length = 0
  for (let i = 0; i < 8; i++) {
    labels.push(`${i}s`)
    dataPoints.push(Math.floor(Math.random() * 50) + 5)
  }
  chart?.update()
}

defineExpose({ pushLoadPoint, reset })
</script>
