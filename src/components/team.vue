<template>
    <section class="bg-gray-900 py-8">
      <div class="container px-6 ">
        <h2 class="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white mb-8">
          Anggota Tim Kami
        </h2>
  
        <Swiper
          :modules="[Navigation, Pagination]"
          :slides-per-view="1"
          :space-between="20"
          :breakpoints="{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }"
          :loop="true"
          navigation
          pagination
          class="!pb-8"
        >
          <SwiperSlide v-for="(member, index) in teamMembers" :key="index" class="text-center">
            <div class="w-full max-w-xs mx-auto">
              <img
                class="object-cover object-center w-full h-48 mx-auto rounded-lg"
                :src="member.image"
                alt="avatar"
              />
              <div class="mt-2">
                <h3 class="text-lg font-medium text-gray-200 dark:text-gray-200">{{ member.name }}</h3>
                <span class="mt-1 font-medium text-gray-200 dark:text-gray-300">{{ member.role }}</span>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  </template>
  
  <script setup>
  import { Swiper, SwiperSlide } from 'swiper/vue';
  import { Navigation, Pagination } from 'swiper/modules';
  import 'swiper/css';
  import 'swiper/css/navigation';
  import 'swiper/css/pagination';
  
  
  const teamMembers = [
    {
      name: 'Ahmed Omer',
      role: 'CEO',
      image: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=739&q=80'
    },
    {
      name: 'Jane Doe',
      role: 'Co-founder',
      image: 'https://images.unsplash.com/photo-1516756587022-7891ad56a8cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80'
    },
    {
      name: 'Doe Jane',
      role: 'Staff Writer',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Patterson Johnson',
      role: 'Staff Writer',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80'
    },
    {
      name: 'Samuel Green',
      role: 'Product Manager',
      image: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=739&q=80'
    },
    {
      name: 'Emily Stone',
      role: 'Marketing Lead',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Chris Brown',
      role: 'Staff Writer',
      image: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=739&q=80'
    },
    {
      name: 'Sophia Lee',
      role: 'Staff Writer',
      image: 'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];
  </script>
  