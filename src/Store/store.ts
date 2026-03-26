import { defineStore } from "pinia";
import type { Parcel } from "../data/dataType";
import { dataParcel } from "../data/data";
import { ref } from "vue";

export const useParce = defineStore("Parcel", () => {
  const parcel = ref<Parcel[]>(dataParcel);
  return { parcel };
});
