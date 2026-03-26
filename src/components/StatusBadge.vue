<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
    :class="badgeClass"
  >
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  status: 'EN_ATTENTE' | 'RECUPERE' | 'EN_TRANSIT' | 'ARRIVE' | 'LIVRE'
}

const props = defineProps<Props>()

// Configuration des statuts avec palette Tailwind v4
const statusConfig = {
  EN_ATTENTE: { label: 'En attente', class: 'bg-neutral-light text-neutral-dark border-neutral-dark/20' },
  RECUPERE: { label: 'Récupéré', class: 'bg-primary-light text-primary border-primary' },
  EN_TRANSIT: { label: 'En transit', class: 'bg-purple-light text-purple border-purple' },
  ARRIVE: { label: 'Arrivé', class: 'bg-warning-light text-warning border-warning' },
  LIVRE: { label: 'Livré', class: 'bg-success-light text-success border-success' },
} as const

const config = computed(() => statusConfig[props.status])

const label = computed(() => config.value.label)
const badgeClass = computed(() => config.value.class)
</script>