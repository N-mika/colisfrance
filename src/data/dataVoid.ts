import type { Agent, Client, Parcel } from "./dataType";

export const emptyParcel: Parcel = {
  id: '',
  trackingNumber: '',

  sender: {
    name: '',
    phone: '',
    country: '',
  },

  receiver: {
    name: '',
    phone: '',
    address: '',
    country: '',
  },

  packageDetails: {
    type: '',
    weight: 0,
    price: 0,
  },

  status: 'EN_ATTENTE',

  assignedAgent: '',

  history: [
    {
      status: '',
      date: '',
      agentId: '',
    },
  ],

  createdAt: '',
};
export const emptyAgent: Agent = {
  _id: '',
  name: '',
  phone: '',
  country: '',
  role: 'AGENT',
};
export const emptyClient: Client = {
  name: '',
  address: '',
  country: '',
  phone: '',
};