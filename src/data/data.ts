import type { Parcel } from "./dataType";

const date = new Date();

export const dataParcel : Parcel[] = [
  {
    id: '1',
    trackingNumber: 'TRK784512',
    sender: { country: 'France', name: 'Jean Dupont', phone: '0102030405' },
    receiver: { address: 'Paris', country: 'France', name: 'Marie Dupont', phone: '0607080910' },
    packageDetails: {
      type: 'Document',
      weight: 1,
      price: 50
    },
    status: 'LIVRE',
    assignedAgent: 'Agent A',
    history: [
      {
        status: 'LIVRE',
        date: date.toISOString(),
        agentId: 'Agent A'
      }
    ],
    createdAt: date.toISOString(),
  },

  {
    id: '2',
    trackingNumber: 'TRK784513',
    sender: { country: 'Maroc', name: 'Paul Bernard', phone: '0612345678' },
    receiver: { address: 'Paris', country: 'France', name: 'Sophie Durand', phone: '0623456789' },
    packageDetails: {
      type: 'Colis',
      weight: 3,
      price: 120
    },
    status: 'EN_TRANSIT',
    assignedAgent: 'Agent B',
    history: [
      {
        status: 'EN_TRANSIT',
        date: date.toISOString(),
        agentId: 'Agent B'
      }
    ],
    createdAt: date.toISOString(),
  },

  {
    id: '3',
    trackingNumber: 'TRK784514',
    sender: { country: 'France', name: 'Alice Robert', phone: '0634567890' },
    receiver: { address: 'Casablanca', country: 'Maroc', name: 'Marc Petit', phone: '0645678901' },
    packageDetails: {
      type: 'Colis',
      weight: 2,
      price: 90
    },
    status: 'ARRIVE',
    assignedAgent: 'Agent C',
    history: [
      {
        status: 'ARRIVE',
        date: date.toISOString(),
        agentId: 'Agent C'
      }
    ],
    createdAt: date.toISOString(),
  },

  {
    id: '4',
    trackingNumber: 'TRK784515',
    sender: { country: 'France', name: 'Thomas Blanc', phone: '0656789012' },
    receiver: { address: 'Rabat', country: 'Maroc', name: 'Julie Roux', phone: '0667890123' },
    packageDetails: {
      type: 'Colis',
      weight: 4,
      price: 150
    },
    status: 'RECUPERE',
    assignedAgent: 'Agent A',
    history: [
      {
        status: 'RECUPERE',
        date: date.toISOString(),
        agentId: 'Agent A'
      }
    ],
    createdAt: date.toISOString(),
  },

  {
    id: '5',
    trackingNumber: 'TRK784516',
    sender: { country: 'Maroc', name: 'Emma Moreau', phone: '0678901234' },
    receiver: { address: 'Lyon', country: 'France', name: 'Lucas Simon', phone: '0689012345' },
    packageDetails: {
      type: 'Document',
      weight: 1,
      price: 40
    },
    status: 'EN_ATTENTE',
    assignedAgent: 'Agent D',
    history: [
      {
        status: 'EN_ATTENTE',
        date: date.toISOString(),
        agentId: 'Agent D'
      }
    ],
    createdAt: date.toISOString(),
  },

  {
    id: '6',
    trackingNumber: 'TRK784517',
    sender: { country: 'France', name: 'Claire Dubois', phone: '0690123456' },
    receiver: { address: 'Marrakech', country: 'Maroc', name: 'Antoine Leroy', phone: '0611122233' },
    packageDetails: {
      type: 'Colis',
      weight: 5,
      price: 200
    },
    status: 'EN_TRANSIT',
    assignedAgent: 'Agent B',
    history: [
      {
        status: 'EN_TRANSIT',
        date: date.toISOString(),
        agentId: 'Agent B'
      }
    ],
    createdAt: date.toISOString(),
  },

  {
    id: '7',
    trackingNumber: 'TRK784518',
    sender: { country: 'Maroc', name: 'Pierre Martin', phone: '0622233344' },
    receiver: { address: 'Nice', country: 'France', name: 'Sarah Cohen', phone: '0633344455' },
    packageDetails: {
      type: 'Colis',
      weight: 2,
      price: 85
    },
    status: 'LIVRE',
    assignedAgent: 'Agent C',
    history: [
      {
        status: 'LIVRE',
        date: date.toISOString(),
        agentId: 'Agent C'
      }
    ],
    createdAt: date.toISOString(),
  },

  {
    id: '8',
    trackingNumber: 'TRK784519',
    sender: { country: 'France', name: 'Julie Garnier', phone: '0644455566' },
    receiver: { address: 'Fès', country: 'Maroc', name: 'David Mercier', phone: '0655566677' },
    packageDetails: {
      type: 'Document',
      weight: 1,
      price: 60
    },
    status: 'ARRIVE',
    assignedAgent: 'Agent A',
    history: [
      {
        status: 'ARRIVE',
        date: date.toISOString(),
        agentId: 'Agent A'
      }
    ],
    createdAt: date.toISOString(),
  },
]