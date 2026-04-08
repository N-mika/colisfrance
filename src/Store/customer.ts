import { defineStore } from "pinia";
import { ref } from "vue";
import type { Customer } from "../data/dataType";

export const useCustomer = defineStore("customer", () => {
  const allCustomer = ref<Customer[]>([]);

  const addCustomer = (newCustomer: Customer) => {
    allCustomer.value.unshift(newCustomer);
  };
  const deleteCustomer = (customerDelete: Customer) => {
    allCustomer.value = allCustomer.value.filter(
      ({ _id }) => _id === customerDelete._id,
    );
  };
  return { allCustomer, addCustomer, deleteCustomer };
});
