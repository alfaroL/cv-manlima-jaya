<template>
  <nav :class="[
      'fixed top-0 w-full z-50 transition-all duration-300',
      isScrolled ? 'bg-white/20 backdrop-blur-md shadow-md' : '!bg-transparent'
    ]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <span class="text-2xl font-bold text-blue-500">CV Manlima Jaya</span>
          </div>
        </div>
        
        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <button class="text-white hover:text-blue-500">
            <router-link :to="{ name: 'home' }">Beranda</router-link>
          </button>
          <button href="#" class="text-white hover:text-blue-500">
            <router-link :to="{ name: 'service' }">Pelayanan</router-link>
          </button>
          <button href="#" class="text-white hover:text-blue-500">
            <router-link :to="{ name: 'portfolio' }">Portfolio</router-link>
          </button>
          
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button
            @click="isMenuOpen = !isMenuOpen"
            class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-indigo-600 focus:outline-none"
          >
            <Bars3Icon v-if="!isMenuOpen" class="h-6 w-6 text-white" />
            <XMarkIcon v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="md:hidden bg-white">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <button class="block px-3 py-2 text-gray-700 hover:text-indigo-600">
          <router-link :to="{ name: 'home' }">Beranda</router-link>
        </button>
        <button class="block px-3 py-2 text-gray-700 hover:text-indigo-600">
          <router-link :to="{ name: 'service' }">Pelayanan</router-link>
        </button>
        <button class="block px-3 py-2 text-gray-700 hover:text-indigo-600">
          <router-link :to="{ name: 'portfolio' }">Portfolio</router-link>
        </button>
        
      </div>
    </div>
  </nav>
<!-- <nav  :class="[
      'fixed top-0 w-full z-50 transition-all duration-300',
      isScrolled ? '!bg-white/2 backdrop-blur-md shadow-md' : '!bg-transparent'
    ]">
  <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <a href="/" class="flex items-center space-x-3 rtl:space-x-reverse">
        <img :src="logo" class="h-8" alt="Manlima Jaya Logo" />
        <span class="self-center text-2xl text-white font-semibold whitespace-nowrap dark:text-white">CV Manlima Jaya</span>
    </a>
    <button data-collapse-toggle="navbar-default" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
        <span class="sr-only">Open main menu</span>
        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
    <div class="hidden w-full md:block md:w-auto" id="navbar-default">
<ul class="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-800 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
        <li>
          <button  class="block py-2 px-3 text-white bg-blue-700 rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500" aria-current="page">
            <router-link :to="{ name: 'home' }">Beranda</router-link>
          </button>
        </li>
        <li>
          <button  class="block py-2 px-3 text-white rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
            <router-link :to="{ name: 'service' }">Services</router-link>
          </button>
        </li>
        <li>
          <button  class="block py-2 px-3 text-white rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">               <router-link :to="{ name: 'portfolio' }">Portfolio</router-link>
          </button>
        </li>
        <li>
          <button href="#" class="block py-2 px-3 text-white rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">       
            <router-link :to="{ name: 'portfolio' }">Contact</router-link>
          </button>
        </li>
      </ul>    
    </div>
  </div>
</nav> -->

</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import logo from '@/assets/images/logo.png'

import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline';

const isMenuOpen = ref(false);

const isScrolled = ref(false)
const route = useRoute()

// Mendeteksi rute aktif untuk highlight menu
const currentRoute = computed(() => {
  return route.name
})

// Fungsi untuk menutup menu saat item diklik
const handleNavClick = (toggleMenu) => {
  // Pada layar mobile, tutup menu setelah klik
  if (window.innerWidth < 1024) {
    toggleMenu()
  }
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
