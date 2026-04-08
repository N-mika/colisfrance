import { defineStore } from "pinia";
import type { User } from "../data/dataType";
import { ref } from "vue";

export const useUser = defineStore("user", () => {
  const allUser = ref<User[]>([]);

  const addUser = (newUser: User) => {
    allUser.value.push(newUser);
  };
  const deleteUser = (userDelete: User) => {
    allUser.value = allUser.value.filter((u) => u._id === userDelete._id);
  };
  return { allUser, addUser, deleteUser };
});
