<script setup>
import { ref } from 'vue'
import logo from '@/assets/images/logo.png'

const data = ref([
  { document: "Akta Notaris" },
  { document: "NPWP" },
  { document: "NIB" },
  { document: "SBU" },
  { document: "SKA Tim Ahli" },
  { document: "SKT Tim Pelaksana" },
  { document: "BPJS Tenaga Kerja" },
  { document: "Sertifikat K3" },
  { document: "Isian Kualifikasi" }
])
</script>


<template>
  <header id="home" class="bg-gray-900 ">
    <div class="border-t border-b border-neutral-900 bg-neutral-900/30">
      <div class="container px-6 py-16 mx-auto ">
        <div class="items-center lg:flex">
          <div class="w-full lg:w-1/2">
            <div class="lg:max-w-lg">
              <h1 class="text-3xl font-semibold text-white lg:text-4xl md:mt-8">
                Tentang Kami <br />
                <span class="text-blue-500">CV Manlima Jaya</span>
              </h1>

              <p class="mt-3 text-gray-400">
                CV Manlima Jaya didirikan pada tanggal 16 Maret 2021 dengan nomor akta notaris: 04 oleh notaris: Agustinus Bambang Hendrianto, SH, M.Kn.
              </p>

              <div class="mt-4">
                <h2 class="font-semibold text-white">Ketersediaan dokumen CV Manlima Jaya:</h2>
                <ol class="ps-5 mt-2 space-y-1 list-decimal list-inside text-gray-400">
                  <li v-for="(item, index) in data" :key="index">{{ item.document }}</li>
                </ol>
              </div>

              <p class="mt-4 text-gray-400 text-justify">
                CV Manlima Jaya adalah CV yang bergerak di bidang jasa konstruksi, termasuk pembangunan gedung kesehatan, pendidikan, perkantoran, jalan raya, jembatan, jaringan irigasi, elektrikal, sarana prasarana, dan sumber daya air. Juga melaksanakan pengadaan barang dan jasa.
              </p>

              <button class="w-full px-5 py-2 mt-6 text-sm tracking-wider text-white uppercase transition-colors duration-300 transform bg-blue-600 rounded-lg lg:w-auto hover:bg-blue-500 focus:outline-none focus:bg-blue-500">
                Atur Jadwal
              </button>
            </div>
          </div>

          <div class="flex items-center justify-center w-full mt-6 lg:mt-0 lg:w-1/2">
            <img 
              class="w-full max-w-xs lg:max-w-md xl:max-w-lg h-auto object-contain" 
              :src="logo" 
              alt="CV Manlima Jaya Logo" 
            />
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

