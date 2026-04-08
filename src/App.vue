<template>

  <div class="w-screen h-screen bg-linear-to-br from-blue-50 to-blue-100">
    <Login @login="onLogin" v-if="login"/>
    <div v-else class="flex">
      <Sidebar />
      <div class="flex-1 h-screen p-4 overflow-auto">
        <router-view />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import Login from './pages/Login.vue';
import Sidebar from './components/Sidebar.vue';

const login = ref<boolean>(false)
const onLogin = (isLoged : boolean)=>{
  console.log(isLoged)
  login.value = isLoged
}
</script>
