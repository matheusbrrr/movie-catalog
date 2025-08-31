<template>
  <nav :class="['sidebar', { 'collapsed': collapsed }]">
    <div class="sidebar-header">
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/393.png" 
           alt="Logo" 
           class="sidebar-logo">
      <button @click="toggleSidebar" class="toggle-btn">
        <span v-if="collapsed">≫</span>
        <span v-else>≪</span>
      </button>
    </div>
    
    <div class="menu-items">
      <router-link to="/" class="menu-item" title="Home">
        <span class="icon">🏠</span>
        <span class="text" v-if="!isCollapsed">Home</span>
      </router-link>
      
      <router-link to="/movies" class="menu-item" title="Gerenciar Filmes">
        <span class="icon">🎬</span>
        <span class="text" v-if="!isCollapsed">Gerenciar Filmes</span>
      </router-link>
      
      <button @click="handleLogout" class="menu-item logout" title="Sair">
        <span class="icon">🚪</span>
        <span class="text" v-if="!isCollapsed">Sair</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import { toast } from 'vue3-toastify'

const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:collapsed'])
const authStore = useAuthStore()
const router = useRouter()

const toggleSidebar = () => {
  emit('update:collapsed', !props.collapsed)
}

const handleLogout = () => {
  authStore.logout()
  toast.info('Logout realizado com sucesso!')
  router.push('/login')
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: 250px;
  background-color: var(--card-background);
  padding: 1rem;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.2);
  z-index: 1000;
}

.sidebar.collapsed {
  width: 80px;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.sidebar-logo {
  width: 50px;
  height: 50px;
  transition: all 0.3s ease;
}

.toggle-btn {
  background: none;
  border: none;
  color: var(--text-color);
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  transition: all 0.3s ease;
}

.toggle-btn:hover {
  color: var(--primary-color);
}

.menu-items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  color: var(--text-color);
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
  background: none;
  width: 100%;
  text-align: left;
  font-size: 1rem;
}

.menu-item:hover, .menu-item.router-link-active {
  background-color: var(--primary-color);
  color: white;
}

.menu-item .icon {
  font-size: 1.25rem;
  margin-right: 1rem;
}

.collapsed .menu-item .icon {
  margin-right: 0;
}

.text {
  white-space: nowrap;
  opacity: 1;
  transition: opacity 0.3s ease;
}

.collapsed .text {
  opacity: 0;
  width: 0;
  overflow: hidden;
}

.logout {
  margin-top: auto;
  color: var(--error-color);
}

.logout:hover {
  background-color: var(--error-color);
  color: white;
}

@media (max-width: 768px) {
  .sidebar {
    width: 80px;
  }
  
  .sidebar.collapsed {
    width: 0;
    padding: 0;
    overflow: hidden;
  }
  
  .text {
    display: none;
  }
  
  .menu-item .icon {
    margin-right: 0;
  }
}
</style>
