<template>
  <div class="space-y-6 p-6">

    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-neutral-dark">Gestion des colis</h1>
        <p class="text-neutral-dark/70 mt-1">{{ parcels.length }} colis au total</p>
      </div>
      <button @click="isModalOpen = true"
        class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors shadow-md font-medium">
        <Plus class="w-5 h-5" />
        Créer un colis
      </button>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg border border-neutral-dark/20 p-4">
      <div class="flex items-center gap-4">
        <Filter class="w-5 h-5 text-neutral-dark/50" />
        <div class="flex gap-4 flex-1">
          <div class="flex-1">
            <select v-model="statusFilter"
              class="w-full px-4 py-2 border text-black border-neutral-dark/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="ALL">Tous les statuts</option>
              <option value="EN_ATTENTE">En attente</option>
              <option value="RECUPERE">Récupéré</option>
              <option value="EN_TRANSIT">En transit</option>
              <option value="ARRIVE">Arrivé</option>
              <option value="LIVRE">Livré</option>
            </select>
          </div>
          <div class="flex-1">
            <select v-model="countryFilter"
              class="w-full px-4 py-2 border border-neutral-dark/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="ALL">Tous les pays</option>
              <option value="France">France</option>
              <option value="Maroc">Maroc</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-lg border border-neutral-dark/20 shadow-sm overflow-auto max-w-[80vw] h-[62vh]">
      <div class="">
        <table class="w-full">
          <thead class="bg-neutral-light">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">Numéro
                de suivi</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Expéditeur</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">
                Destinataire</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">Route
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">Statut
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">Agent
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-neutral-dark/50 uppercase tracking-wider">Date
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-neutral-dark/20">
            <tr v-for="parcel in filteredParcels" :key="parcel.id" @click="goToParcel(parcel.id)"
              class="hover:bg-neutral-light/50 cursor-pointer transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-primary">{{ parcel.trackingNumber }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark">{{ parcel.sender.name }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark">{{ parcel.receiver.name }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark/50">{{ parcel.sender.country }} → {{ parcel.receiver.country }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <StatusBadge :status="parcel.status" />
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark/50">{{ parcel.assignedAgent }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-neutral-dark/50">{{ parcel.createdAt }}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <CreateParcelModal :is-open="isModalOpen" @close="isModalOpen = false" @submit="handleCreateParcel" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import StatusBadge from '../components/StatusBadge.vue'
import { Plus, Filter } from 'lucide-vue-next'
import CreateParcelModal from '../components/CreateParcelModal.vue'
import type { Parcel, ParcelStatus } from '../data/dataType'
import {useParce} from '../Store/store'

const parceStore = useParce()
const dataParcel = parceStore.parcel
// Router
const router = useRouter()

// State
const isModalOpen = ref(false)
const statusFilter = ref<ParcelStatus | 'ALL'>('ALL')
const countryFilter = ref<string>('ALL')
const parcels = ref<Parcel[]>(dataParcel);

// Computed filtered parcels
const filteredParcels = computed(() =>
  parcels.value.filter(parcel =>
    (statusFilter.value === 'ALL' || parcel.status === statusFilter.value) &&
    (countryFilter.value === 'ALL' || parcel.sender.country === countryFilter.value || parcel.receiver.country === countryFilter.value)
  )
)

// Methods
const handleCreateParcel = (data: Parcel) => {

  console.log(data.packageDetails.weight)
  const newParcel: Parcel = {
    id: String(parcels.value.length + 1),
    trackingNumber: `TRK${Math.floor(Math.random() * 900000) + 100000}`,
    sender: { name : data.sender.name , country : data.sender.name , phone : ''},
    receiver: {name : data.receiver.name ,address : '', country : data.sender.name , phone : ''},
    status: 'EN_ATTENTE',
    assignedAgent: 'Agent A',
    createdAt: new Date().toISOString().split('T')[0] as string,
    history : [{agentId : '' , date : ' ' , status : " "}],
    packageDetails : {
      price : data.packageDetails.price,
      type : data.packageDetails.type,
      weight : data.packageDetails.weight
    }
  }
  parceStore.addParcel(newParcel);
}

const goToParcel = (id: string) => {
  router.push(`/colismanagement/${id}`)
}
</script>