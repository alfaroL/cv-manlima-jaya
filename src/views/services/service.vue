<script setup>
import { ref } from 'vue'

import construct1 from '@/assets/images/construck1.jpg'
import construct2 from '@/assets/images/construck2.jpg'

const data = ref([
  {
    image: construct1,
    title: 'Konstruksi Bangunan',
    paragraph: 'Membangun rumah, gedung, dan fasilitas lainnya dengan kualitas terbaik dan tenaga ahli berpengalaman.',
    list: ['Material berkualitas tinggi', 'Desain sesuai kebutuhan klien']
  },
  {
    image: construct2,
    title: 'Desain dan Perencanaan',
    paragraph: 'Jasa desain arsitektur dan perencanaan struktur untuk proyek-proyek pembangunan sesuai kebutuhan klien.',
    list: ['Desain inovatif dan fungsional', 'Rencana anggaran biaya terperinci']
  },
  {
    image: construct1,
    title: 'Renovasi dan Perbaikan',
    paragraph: 'Memperbaiki dan merenovasi bangunan lama agar lebih kokoh dan modern sesuai keinginan klien.',
    list: ['Penanganan kerusakan struktural', 'Penggantian material lama dengan yang baru']
  },
])
</script>

<template>
  <section class="px-4 py-16 lg:px-30 bg-gray-900">
    <h1 class="text-2xl font-semibold text-center text-white lg:text-3xl mb-4 md:mt-8">
      Layanan Kami
    </h1>
    <p class="text-center text-gray-500 mb-12">
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum quam voluptatibus
    </p>

    <div class="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <div 
        v-for="(item, index) in data" 
        :key="index" 
        class="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
      >
        <img :src="item.image" alt="" class="object-cover w-full h-48 sm:h-64 md:h-72 lg:h-48" />
        <div class="p-6">
          <h3 class="text-xl font-semibold text-white mb-2">{{ item.title }}</h3>
          <p class="text-gray-400 mb-4">{{ item.paragraph }}</p>
          <ul class="list-disc pl-4 text-gray-400">
            <li v-for="(listItem, idx) in item.list" :key="idx">{{ listItem }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
