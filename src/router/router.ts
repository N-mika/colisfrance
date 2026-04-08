import { createWebHistory, createRouter } from "vue-router";
import HelloWorld from "../components/HelloWorld.vue";
import Dashboard from "../pages/Dashboard.vue";
import ColisManagement from "../pages/ColisManagement.vue";
import ClientManagement from "../pages/ClientManagement.vue";
import AgentManagement from "../pages/AgentManagement.vue";
import NotFound from "../pages/NotFound.vue";
import Parcel from "../pages/Parcel.vue";

const routes = [
  { path: "/", component: Dashboard },
  { path: "/tracking", component: HelloWorld },
  { path: "/dashboard", component: Dashboard },
  { path: "/colisManagement", component: ColisManagement },
  {path : "/colismanagement/:id", component : Parcel},
  { path: "/client", component: ClientManagement },
  { path: "/agent", component: AgentManagement },
    // Route 404 
  {
    path: '/:pathMatch(.*)*', // catch-all
    name: 'NotFound',
    component: NotFound
  }
];
export const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});
