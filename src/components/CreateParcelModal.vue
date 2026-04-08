<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">

      <!-- Header -->
      <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h2 class="text-xl font-semibold text-gray-900">Créer un nouveau colis</h2>
        <button @click="onClose" class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <X class="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="p-6 space-y-6 text-black">

        <!-- Sender info -->
        <div>
          <h3 class="text-lg font-medium text-gray-900 mb-4">Informations expéditeur</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
              <input type="text" v-model="formData.sender.name"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input type="text" v-model="formData.sender.country"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Pays</label>
              <select v-model="formData.sender.country"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required>
                <option value="">Sélectionner un pays</option>
                <option value="France">France</option>
                <option value="Maroc">Maroc</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Receiver info -->
        <div>
          <h3 class="text-lg font-medium text-gray-900 mb-4">Informations destinataire</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
              <input type="text" v-model="formData.receiver.name"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input type="text" v-model="formData.receiver.address"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Pays</label>
              <select v-model="formData.receiver.country"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required>
                <option value="">Sélectionner un pays</option>
                <option value="France">France</option>
                <option value="Maroc">Maroc</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Package details -->
        <div>
          <h3 class="text-lg font-medium text-gray-900 mb-4">Détails du colis</h3>
          <div class="grid grid-cols-2 gap-4">
            <!-- <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Poids (kg)</label>
              <input type="number" step="0.1" v-model="formData.packageDetails.weight"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
                required />
            </div> -->
            <div>
              <InputField label="Poid" :requierd="true" type="number" step="0.1" v-model:value="formData.packageDetails.weight"></InputField>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Prix (€)</label>
              <input type="number" step="0.01" v-model="formData.packageDetails.price"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
                required />
            </div>
          </div>
          <div class="mt-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea v-model="formData.packageDetails.type" rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
              placeholder="Décrire le contenu du colis..."></textarea>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex gap-3 pt-4 border-t border-gray-200">
          <button type="button" @click="onClose"
            class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">Annuler</button>
          <button type="submit"
            class="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors font-medium">Créer
            le colis</button>
        </div>

      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { X } from 'lucide-vue-next'
import type { Parcel, } from '../data/dataType'
import { emptyParcel } from '../data/dataVoid'
import InputField from './ui/InputField.vue'

interface Props {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Parcel) => void
}

const props = defineProps<Props>()

const formData = reactive<Parcel>(emptyParcel)

// Reset form when modal is closed
watch(() => props.isOpen, (newVal) => {
  if (!newVal) {
    Object.assign(formData, {
      senderName: '',
      senderAddress: '',
      senderCountry: '',
      receiverName: '',
      receiverAddress: '',
      receiverCountry: '',
      weight: '',
      price: '',
      description: '',
    })
  }
})

const handleSubmit = () => {
  props.onSubmit({ ...formData })
  props.onClose()
}
</script>