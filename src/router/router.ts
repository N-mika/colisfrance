import { createWebHistory, createRouter } from "vue-router";
import HelloWorld from "../components/HelloWorld.vue";
import Dashboard from "../pages/Dashboard.vue";
import ColisManagement from "../pages/ColisManagement.vue";
import ClientManagement from "../pages/ClientManagement.vue";
import AgentManagement from "../pages/AgentManagement.vue";

const routes = [
  { path: "/", component: Dashboard },
  { path: "/tracking", component: HelloWorld },
  { path: "/dashboard", component: Dashboard },
  { path: "/colisManagement", component: ColisManagement },
  { path: "/client", component: ClientManagement },
  { path: "/agent", component: AgentManagement },
];
export const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});
