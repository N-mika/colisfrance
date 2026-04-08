export type ParcelStatus = 'EN_ATTENTE' | 'RECUPERE' | 'EN_TRANSIT' | 'ARRIVE' | 'LIVRE'

export type Parcel = {
  id: string;
  trackingNumber: string; // ex: COL-2026-0001

  sender: {
    name: string;
    phone: string;
    country: string;
  };

  receiver: {
    name: string;
    phone: string;
    address: string;
    country: string;
  };

  packageDetails: {
    type: string;
    weight: number;
    price: number;
  };

  status: ParcelStatus;

  assignedAgent: string; // id agent

  history: [
    {
      status: string;
      date: string;
      agentId: string;
    },
  ];

  createdAt: string;
};

export type User = {
  _id: string;
  name: string;
  phone: string;
  country: string;
  role: "AGENT";
};
export type Customer = {
  _id : string;
  name: string;
  address: string;
  country: string;
  phone: string;
};