<template>
  <section class="bg-gray-900">
    <div class="container px-6 py-10 mx-auto">
      <h1 class="text-2xl font-semibold text-center text-white capitalize lg:text-3xl">Portfolio</h1>
      <p class="mt-4 text-center text-gray-500">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>

      <div class="grid grid-cols-1 gap-8 mt-8 xl:mt-12 xl:gap-12 md:grid-cols-2 xl:grid-cols-3">
        <div
          v-for="(item, index) in visibleItems"
          :key="index"
          class="overflow-hidden bg-cover rounded-lg cursor-pointer h-96 group"
          :style="`background-image:url(${item.image})`"
          @click="goToDetail(item)"
        >
          <div
            class="flex flex-col justify-center w-full h-full px-8 py-4 transition-opacity duration-700 opacity-0 backdrop-blur-sm bg-gray-800/60 group-hover:opacity-100">
            <h2 class="mt-4 text-xl font-semibold text-white capitalize">{{ item.title }}</h2>
            <p class="mt-2 text-lg tracking-wider text-blue-400 uppercase">{{ item.category }}</p>
          </div>
        </div>
      </div>

      <div class="flex justify-center mt-8" v-if="visibleItems.length < items.length">
        <button
          @click="loadMore"
          class="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50"
        >
          View More
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';


import contruct1 from '@/assets/images/construck1.jpg'
import contruct2 from '@/assets/images/construck2.jpg'


const router = useRouter();

const items = ref([
  {
    id: 1,
    title: 'Renovasi Bangunan Sekolah',
    category: 'Renovasi dan Perbaikan',
    description: 'Renovasi bangunan sekolah',
    image: contruct1,
  },
  {
    id: 2,
    title: 'Pembangunan Kamar Mandi Kantor Desa',
    category: 'Konstruksi Bangunan',
    description: 'A collection of UI kit designs.',
    image: contruct2,
  },
  {
    id: 3,
     title: 'Desain Perencanaan anggaran pembangunan kamar mandi desa',
    category: 'Desain dan Perencanaan',
    description: 'Mobile mockups for app design.',
    image: contruct1,
  },
  {
    id: 4,
    title: 'Modern landing page designs',
    category: 'Landing Page',
    description: 'Landing pages with modern design.',
    image: contruct2,
  },
]);

const itemsToShow = ref(3);
const visibleItems = ref(items.value.slice(0, itemsToShow.value));

const loadMore = () => {
  itemsToShow.value += 3;
  visibleItems.value = items.value.slice(0, itemsToShow.value);
};

const goToDetail = (item) => {
  router.push({ name: 'PortfolioDetail', params: { id: item.id } });
};
</script>

<style scoped>
button:focus {
  outline: none;
}
</style>
