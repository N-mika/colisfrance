<template>
  <div class="p-6 max-w-7xl mx-auto space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Gestion des Agent (Utilisateur)</h1>
      <button @click="isModalOpen = true" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Ajouter un agent
      </button>
    </div>

    <!-- Liste des clients -->
    <table class="w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Nom</th>
          <th class="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Adresse</th>
          <th class="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Pays</th>
          <th class="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Téléphone</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(client, index) in clients" :key="index" class="hover:bg-gray-50">
          <td class="px-6 py-4">{{ client.name }}</td>
          <td class="px-6 py-4">{{ client.address }}</td>
          <td class="px-6 py-4">{{ client.country }}</td>
          <td class="px-6 py-4">{{ client.phone }}</td>
        </tr>
      </tbody>
    </table>

    <!-- Modal ajout client -->
    <AddClientModal :isOpen="isModalOpen" @close="isModalOpen = false" @submit="addClient" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import AddClientModal from '../components/AddClientModal.vue';

interface Client {
  name: string;
  address: string;
  country: string;
  phone: string;
}

const clients = ref<Client[]>([]);
const isModalOpen = ref(false);

const addClient = (client: Client) => {
  clients.value.push(client);
}
</script>