<template>
  <aside class="w-64 bg-white border-r border-neutral-dark/20 h-screen sticky top-0 flex flex-col">
    
    <!-- Logo -->
    <div class="p-6 border-b border-neutral-dark/20">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Package class="w-5 h-5 text-white" />
        </div>
        <span class="font-semibold text-lg text-neutral-dark">ParcelTrack</span>
      </div>
    </div>

    <!-- Nav -->
    <nav class="flex-1 p-4 space-y-1">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        :exact="link.end"
        class="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors"
        :class="isActiveLink(link.to, link.end) ? 'bg-primary-light text-primary' : 'text-neutral-dark hover:bg-neutral-light'"
      >
        <component :is="link.icon" class="w-5 h-5" />
        {{ link.label }}
      </RouterLink>
    </nav>

    <!-- User Info -->
    <div class="p-4 border-t border-neutral-dark/20">
      <div class="flex items-center gap-3 px-4 py-3">
        <div class="w-8 h-8 bg-neutral-dark/20 rounded-full flex items-center justify-center">
          <span class="text-sm font-medium text-neutral-dark">
            {{ userRole === 'admin' ? 'A' : 'AG' }}
          </span>
        </div>
        <div class="flex-1">
          <p class="text-sm font-medium text-neutral-dark">
            {{ userRole === 'admin' ? 'Admin' : 'Agent' }}
          </p>
          <p class="text-xs text-neutral-dark/50">
            {{ userRole === 'admin' ? 'admin@parceltrack.com' : 'agent@parceltrack.com' }}
          </p>
        </div>
      </div>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { LayoutDashboard, Package, Users } from 'lucide-vue-next'

interface Link {
  to: string
  label: string
  icon: any
  end?: boolean
}
const userRole = 'admin'
const props = {
  userRole : userRole
}
// interface Props {
//   userRole: 'admin' | 'agent'
// }

// const props = defineProps<Props>()

// Links selon rôle
const adminLinks: Link[] = [
  { to: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/colismanagement', label: 'Colis', icon: Package },
  { to: '/client', label: 'Client', icon: Users },
  { to: '/agent', label: 'Agent', icon: Users },
]

const agentLinks: Link[] = [
  { to: '/agent', label: 'Mes colis', icon: Package, end: true },
]

const links = computed(() => (props.userRole === 'admin' ? adminLinks : agentLinks))

// Vérifier si le lien est actif
const route = useRoute()
const isActiveLink = (to: string, exact?: boolean) => {
  if (exact) return route.path === to
  return route.path.startsWith(to)
}
</script>