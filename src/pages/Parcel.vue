<template>
  <div class="max-w-5xl mx-auto p-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:justify-between items-start md:items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">DÉTAIL DU COLIS</h1>
      <span class="mt-2 md:mt-0 px-4 py-2 rounded-full text-white font-semibold" :class="statusColor(parcel.status)">
        {{ parcel.status }}
      </span>
    </div>

    <!-- Tracking Number -->
    <div class="mb-8 bg-gray-50 p-4 rounded-lg shadow-sm">
      <h2 class="text-lg font-semibold text-gray-700 mb-2">Numéro de suivi</h2>
      <p class="text-gray-900 font-mono">{{ parcel.trackingNumber }}</p>
    </div>

    <!-- Sender & Receiver -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <!-- Expéditeur -->
      <div class="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">Expéditeur</h2>
        <p><span class="font-medium">Nom :</span> {{ parcel.sender.name }}</p>
        <p><span class="font-medium">Téléphone :</span> {{ parcel.sender.phone }}</p>
        <p><span class="font-medium">Pays :</span> {{ parcel.sender.country }}</p>
      </div>

      <!-- Destinataire -->
      <div class="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">Destinataire</h2>
        <p><span class="font-medium">Nom :</span> {{ parcel.receiver.name }}</p>
        <p><span class="font-medium">Téléphone :</span> {{ parcel.receiver.phone }}</p>
        <p><span class="font-medium">Adresse :</span> {{ parcel.receiver.address }}</p>
        <p><span class="font-medium">Pays :</span> {{ parcel.receiver.country }}</p>
      </div>
    </div>

    <!-- Package Details -->
    <div class="bg-white p-6 rounded-xl shadow mb-8 hover:shadow-lg transition">
      <h2 class="text-xl font-semibold text-gray-700 mb-4">Détails du colis</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <p class="text-gray-500">Type</p>
          <p class="font-medium text-gray-900">{{ parcel.packageDetails.type }}</p>
        </div>
        <div>
          <p class="text-gray-500">Poids</p>
          <p class="font-medium text-gray-900">{{ parcel.packageDetails.weight }} kg</p>
        </div>
        <div>
          <p class="text-gray-500">Prix</p>
          <p class="font-medium text-gray-900">{{ parcel.packageDetails.price }} €</p>
        </div>
      </div>
    </div>

    <!-- Assigned Agent & Created At -->
    <div class="flex flex-col md:flex-row justify-between mb-8 gap-4">
      <div class="bg-white p-6 rounded-xl shadow flex-1 hover:shadow-lg transition">
        <h2 class="text-lg font-semibold text-gray-700 mb-2">Agent Assigné</h2>
        <p class="text-gray-900 font-medium">{{ parcel.assignedAgent }}</p>
      </div>
      <div class="bg-white p-6 rounded-xl shadow flex-1 hover:shadow-lg transition">
        <h2 class="text-lg font-semibold text-gray-700 mb-2">Créé le</h2>
        <p class="text-gray-900 font-medium">{{ parcel.createdAt }}</p>
      </div>
    </div>

    <!-- History -->
    <div class="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
      <h2 class="text-xl font-semibold text-gray-700 mb-4">Historique</h2>
      <ul class="divide-y divide-gray-200">
        <li v-for="(h, index) in parcel.history" :key="index" class="py-2 flex justify-between items-center">
          <span class="text-gray-700">{{ h.date }} - {{ h.status }}</span>
          <span class="text-gray-500 text-sm">Agent: {{ h.agentId }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import type { Parcel, ParcelStatus } from '../data/dataType';
import { useParce } from '../Store/store';
import { useRoute } from 'vue-router';
import { emptyParcel } from '../data/dataVoid';

const route = useRoute();
const parcelStore = useParce();
const parcelId = route.params.id;

const parcel = ref<Parcel>(emptyParcel)
onMounted(() => {
  let parcelFind = parcelStore.parcel.find(({ id }) => id === parcelId);
  if (parcelFind) {
    parcel.value = parcelFind
  }
})
// Badge color en fonction du statut
const statusColor = (status: ParcelStatus) => {
  switch (status) {
    case 'EN_ATTENTE':
      return 'bg-yellow-500';
    case 'RECUPERE':
      return 'bg-blue-500';
    case 'EN_TRANSIT':
      return 'bg-indigo-500';
    case 'ARRIVE':
      return 'bg-green-500';
    case 'LIVRE':
      return 'bg-gray-700';
    default:
      return 'bg-gray-400';
  }
};
</script>