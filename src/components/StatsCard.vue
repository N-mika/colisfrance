<template>
  <div class="bg-white rounded-lg border border-neutral-dark/20 p-6 shadow-sm">
    <div class="flex items-center justify-between">
      
      <!-- Texte -->
      <div class="flex-1">
        <p class="text-sm font-medium text-neutral-dark/70">{{ title }}</p>
        <p class="mt-2 text-3xl font-semibold text-neutral-dark">{{ value }}</p>
        <p v-if="trend" :class="trend.isPositive ? 'text-success' : 'text-error'" class="mt-2 text-sm">
          {{ trend.isPositive ? '↑' : '↓' }} {{ trend.value }}
        </p>
      </div>

      <!-- Icône -->
      <div :class="iconBgClass" class="w-12 h-12 rounded-lg flex items-center justify-center">
        <component :is="icon" class="w-6 h-6" />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { LucideIcon } from 'lucide-vue-next'

interface Trend {
  value: string
  isPositive: boolean
}

interface Props {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: Trend
  color?: 'blue' | 'green' | 'yellow' | 'purple'
}

const props = defineProps<Props>()

// Couleurs dynamiques avec Tailwind v4
const colorMap: Record<string, string> = {
  blue: 'bg-primary-light text-primary',
  green: 'bg-success-light text-success',
  yellow: 'bg-warning-light text-warning',
  purple: 'bg-purple-light text-purple', // si tu veux ajouter violet dans palette
}

const iconBgClass = colorMap[props.color ?? 'blue']
</script>