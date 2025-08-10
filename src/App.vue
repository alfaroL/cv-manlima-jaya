

<template>
  <div>
    <Navbar />
    <div>
      <router-view></router-view>
    </div>
  <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/mainNavbar.vue'
import Footer from './components/mainFooter.vue'
</script>

