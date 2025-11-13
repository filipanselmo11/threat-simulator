import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import MalwarePage from '@/pages/simulators/MalwarePage.vue'
import PhishingPage from '@/pages/simulators/PhishingPage.vue'
import DdosPage from '@/pages/simulators/DdosPage.vue'
import About from '@/pages/About.vue'
import EngineeringPage from '@/pages/simulators/EngineeringPage.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/simulator/malware', name: 'malware', component: MalwarePage },
  { path: '/simulator/phishing', name: 'phishing', component: PhishingPage },
  { path: '/simulator/ddos', name: 'ddos', component: DdosPage },
  { path: '/simulator/engenharia-social', name: 'engineering', component: EngineeringPage }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
