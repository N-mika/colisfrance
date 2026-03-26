<template>
  <div class="p-6 space-y-6">

    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-neutral-dark">Dashboard</h1>
      <p class="text-neutral-dark/70 mt-1">Vue d'ensemble de votre activité</p>
    </div>

    <!-- Stats grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        v-for="stat in stats"
        :key="stat.title"
        :title="stat.title"
        :value="stat.value"
        :icon="stat.icon"
        :color="stat.color"
        :trend="stat.trend"
      />
    </div>

    <!-- Recent activity table -->
    <div class="bg-white rounded-lg border border-neutral-dark/20 shadow-sm">
      <div class="px-6 py-4 border-b border-neutral-dark/20">
        <h2 class="text-lg font-semibold text-neutral-dark">Activité récente</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-neutral-light">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Numéro de suivi
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Expéditeur
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Destinataire
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Statut
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Agent
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-neutral-dark/20">
            <tr
              v-for="item in recentActivity"
              :key="item.id"
              class="hover:bg-neutral-light/50 cursor-pointer transition-colors"
            >
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-primary">{{ item.tracking }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark">{{ item.sender }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark">{{ item.receiver }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <StatusBadge :status="item.status" />
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark/50">{{ item.agent }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark/50">{{ item.date }}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import StatsCard from '../components/StatsCard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import { Package, Truck, CheckCircle2, Clock } from 'lucide-vue-next'

interface Trend {
  value: string
  isPositive: boolean
}

interface Stat {
  title: string
  value: string
  icon: any
  color: any
  trend: Trend
}

interface Activity {
  id: string
  tracking: string
  sender: string
  receiver: string
  status: any
  agent: string
  date: string
}

// Stats
const stats: Stat[] = [
  { title: 'Total colis', value: '1,284', icon: Package, color: 'green', trend: { value: '+12%', isPositive: true } },
  { title: 'En transit', value: '342', icon: Truck, color: 'purple', trend: { value: '+8%', isPositive: true } },
  { title: 'Livrés', value: '856', icon: CheckCircle2, color: 'green', trend: { value: '+15%', isPositive: true } },
  { title: 'En attente', value: '86', icon: Clock, color: 'yellow', trend: { value: '-5%', isPositive: false } },
]

// Recent activity
const recentActivity: Activity[] = [
  { id: 'COL-2024-001', tracking: 'TRK784512', sender: 'Jean Dupont', receiver: 'Marie Martin', status: 'LIVRE', agent: 'Agent A', date: '2024-03-22' },
  { id: 'COL-2024-002', tracking: 'TRK784513', sender: 'Paul Bernard', receiver: 'Sophie Durand', status: 'EN_TRANSIT', agent: 'Agent B', date: '2024-03-22' },
  { id: 'COL-2024-003', tracking: 'TRK784514', sender: 'Alice Robert', receiver: 'Marc Petit', status: 'ARRIVE', agent: 'Agent C', date: '2024-03-21' },
  { id: 'COL-2024-004', tracking: 'TRK784515', sender: 'Thomas Blanc', receiver: 'Julie Roux', status: 'RECUPERE', agent: 'Agent A', date: '2024-03-21' },
  { id: 'COL-2024-005', tracking: 'TRK784516', sender: 'Emma Moreau', receiver: 'Lucas Simon', status: 'EN_ATTENTE', agent: 'Agent D', date: '2024-03-20' },
]
</script>