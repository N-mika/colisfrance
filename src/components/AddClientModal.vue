<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold text-gray-900">Ajouter un client</h2>
        <button @click="closeModal" class="p-2 hover:bg-gray-100 rounded-lg">
          <X class="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
          <input v-model="formData.name" type="text"
                 class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                 required />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
          <input v-model="formData.address" type="text"
                 class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                 required />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Pays</label>
          <select v-model="formData.country"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required>
            <option value="">Sélectionner un pays</option>
            <option value="France">France</option>
            <option value="Maroc">Maroc</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
          <input v-model="formData.phone" type="tel"
                 class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                 required />
        </div>

        <div class="flex gap-3 pt-4 border-t border-gray-200">
          <button type="button" @click="closeModal"
                  class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            Annuler
          </button>
          <button type="submit"
                  class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Ajouter
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { X } from 'lucide-vue-next';
import type { Customer } from '../data/dataType';



const props = defineProps<{
  isOpen: boolean
}>();

const emit = defineEmits<{
  (e: 'close'): void,
  (e: 'submit', data: Customer): void
}>();

const formData = reactive<Customer>({
  name: '',
  address: '',
  country: '',
  phone: ''
});

function handleSubmit() {
  emit('submit', { ...formData });
  resetForm();
  emit('close');
}

function closeModal() {
  resetForm();
  emit('close');
}

function resetForm() {
  formData.name = '';
  formData.address = '';
  formData.country = '';
  formData.phone = '';
}
</script>