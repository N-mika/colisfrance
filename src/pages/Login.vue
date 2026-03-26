<template>
  <div class="flex h-full items-center justify-center bg-neutral-light">
    <div class="w-full max-w-md">

      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
          <Package class="w-8 h-8 text-white" />
        </div>
        <h1 class="text-3xl font-bold text-neutral-dark">ParcelTrack</h1>
        <p class="text-neutral-dark/70 mt-2">Système de gestion de colis</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <form @submit.prevent="handleSubmit" class="space-y-6">

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-neutral-dark mb-2">
              Email
            </label>

            <div class="relative">
              <Mail class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-dark/40" />
              <input id="email" type="email" v-model="email" placeholder="admin@parceltrack.com"
                class="w-full pl-10 pr-4 py-3 border border-neutral-dark/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required />
            </div>
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-neutral-dark mb-2">
              Mot de passe
            </label>

            <div class="relative">
              <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-dark/40" />
              <input id="password" type="password" v-model="password" placeholder="••••••••"
                class="w-full pl-10 pr-4 py-3 border border-neutral-dark/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required />
            </div>
          </div>

          <!-- Submit -->
          <button type="submit"
            class="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-light transition shadow-md">
            Se connecter
          </button>

          <!-- Link -->
          <div class="text-center pt-4 border-t border-neutral-dark/20">
            <router-link to="/tracking" class="text-secondary hover:text-secondary/80 text-sm font-medium">
              Suivre un colis →
            </router-link>
          </div>

        </form>
      </div>

      <p class="text-center text-neutral-dark/70 text-sm mt-6">
        Système de gestion de colis international
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Package, Mail, Lock } from 'lucide-vue-next'

// State
const role = ref<'admin' | 'agent'>('admin')
const email = ref<string>('')
const password = ref<string>('')

// Router
const router = useRouter()

const emits = defineEmits<{
  (e: 'login', isLoged: boolean): void
}>()

// Submit
const handleSubmit = () => {
  if (role.value === 'admin') {
    console.log('log')
    emits('login', false)
    router.push('/')
  } else {
    router.push('/agent')
  }
}
</script>