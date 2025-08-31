<template>
  <div class="app-container">
    <Sidebar v-if="isAuthenticated" v-model:collapsed="isSidebarCollapsed" />
    <main :class="['main-content', { 'with-sidebar': isAuthenticated, 'sidebar-collapsed': isSidebarCollapsed }]">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useAuthStore } from './stores/auth'
import Sidebar from './components/Sidebar.vue'

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)
const isSidebarCollapsed = ref(false)
</script>

<style>
body {
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
  background-color: var(--background-color);
}

.app-container {
  min-height: 100vh;
  display: flex;
}

.main-content {
  flex: 1;
  transition: margin-left 0.3s ease;
  width: 100%;
}

.main-content.with-sidebar {
  margin-left: 250px;
}

.main-content.with-sidebar.sidebar-collapsed {
  margin-left: 80px;
}

@media (max-width: 768px) {
  .main-content.with-sidebar {
    margin-left: 80px;
  }
  
  .main-content.with-sidebar.sidebar-collapsed {
    margin-left: 0;
  }
}
</style>
