import type { User, Customer, Parcel } from "./dataType";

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
export const emptyAgent: User = {
  _id: '',
  name: '',
  phone: '',
  country: '',
  role: 'AGENT',
};
export const emptyClient: Customer = {
  name: '',
  address: '',
  country: '',
  phone: '',
};