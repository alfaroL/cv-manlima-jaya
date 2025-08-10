<template>
  <!-- Blog Article -->
<div class=" bg-gray-900 px-4  lg:pt-10 pb-12 sm:px-6 lg:px-8 mx-auto ">
  <div v-if="item" class="max-w-2xl md:mx-auto pt-15">

    <!-- Content -->
    <div class="space-y-5 md:space-y-8">
      <div class="space-y-3">
        <h2 class="text-2xl font-bold md:text-3xl dark:text-white">{{ item.title }}</h2>

      </div>

      <figure>
        <img class="w-full h-96 object-cover rounded-xl" :src="item.image" :alt=" item.title ">
        <figcaption class="mt-3 text-sm text-center text-gray-500 dark:text-neutral-500">
          {{item.category}}
        </figcaption>
      </figure>

      <p class="text-lg text-gray-800 dark:text-neutral-200">{{ item.description }}</p>

    </div>
    <!-- End Content -->
  </div>
  <NotFound v-else/>
</div>
<!-- End Blog Article -->

  <!-- <section class="bg-gray-900 min-h-screen flex items-center justify-center p-10">
    <div v-if="item" class="max-w-3xl bg-gray-800 p-6 rounded-lg shadow-lg text-white">
      <h1 class="text-2xl font-semibold mb-4">{{ item.title }}</h1>
      <img :src="item.image" alt="Portfolio Image" class="w-full h-64 object-cover rounded-lg mb-4" />
      <p class="mb-4">{{ item.description }}</p>
      <p class="text-blue-400 uppercase">{{ item.category }}</p>
      <button @click="goBack" class="mt-6 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">
        Back to Portfolio
      </button>
    </div>
    <NotFound v-else/>
  </section> -->
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import construct1 from '@/assets/images/construck1.jpg'
import construct2 from '@/assets/images/construck2.jpg'


import NotFound from '../error/error.vue';

const route = useRoute();
const router = useRouter();

const items = [
  {
    id: 1,
    title: 'Renovasi Bangunan Sekolah',
    category: 'Renovasi dan Perbaikan',
    description: 'Collection of the best website designs.Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. ',
    image: construct1,
  },
  {
    id: 2,
    title: 'Pembangunan Kamar Mandi Kantor Desa',
    category: 'Konstruksi Bangunan',
    description: 'A collection of UI kit designs. Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. ',
    image: construct2,
  },
  {
    id: 3,
    title: 'Desain Perencanaan anggaran pembangunan kamar mandi desa',
    category: 'Desain dan Perencanaan',
    description: 'Mobile mockups for app design. Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. ',
    image: construct1,
  },
  
  {
    id: 4,
    title: 'Modern landing page designs',
    category: 'Landing Page',
    description: 'Landing pages with modern design. Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. Thats why we are excited to share that we now have a  which will allow individual designers, startups and other small teams a chance to create a culture of openness early on. ',
    image: construct2,
  },
];

const item = ref(items.find((i) => i.id === Number(route.params.id)));

const goBack = () => {
  router.push({ name: 'portfolio' });
};
</script>
