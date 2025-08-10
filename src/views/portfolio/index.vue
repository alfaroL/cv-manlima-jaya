<template>
      <section class="bg-gray-900 pt-14 sm:pt-6 ">
        <Portfolio  />
          <h1 class="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white mt-20">Daftar Proyek yang di kerjakan</h1>
          <p class="mt-4 text-center text-gray-300">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum quam voluptatibus
          </p>

          <div class="border border-neutral-800 bg-neutral-900/50 p-8 text-center shadow mt-20">
        <div class="container px-6 py-8 mx-auto rounded-md ">
        <table id="pagination-table">
          <thead>
            <tr>
              <th>Model Name</th>
              <th>Developer</th>
              <th>Release Date</th>
              <th>Parameters</th>
              <th>Primary Application</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in data" :key="index">
              <td class="font-medium  whitespace-nowrap text-white">{{ item.modelName }}</td>
              <td>{{ item.developer }}</td>
              <td>{{ item.releaseDate }}</td>
              <td>{{ item.parameters }}</td>
              <td>{{ item.application }}</td>
            </tr>
          </tbody>
        </table>
        </div>
        </div>
        </section>
        

</template>

<script setup>
import Portfolio from '@/components/Portfolio.vue'
import { ref, onMounted } from 'vue'
import { DataTable } from 'simple-datatables'

const data = ref([
  { modelName: "GPT-4", developer: "OpenAI", releaseDate: "March 2023", parameters: "1 trillion", application: "NLP" },
  { modelName: "GPT-3", developer: "OpenAI", releaseDate: "June 2020", parameters: "175 billion", application: "NLP" },
  { modelName: "BERT", developer: "Google", releaseDate: "October 2018", parameters: "340 million", application: "NLP" },
  { modelName: "LLaMA", developer: "Meta", releaseDate: "February 2023", parameters: "65 billion", application: "Research" },
  { modelName: "Claude", developer: "Anthropic", releaseDate: "July 2023", parameters: "1.5 trillion", application: "NLP" },
  { modelName: "Deepsek", developer: "Deepsek", releaseDate: "March 2023", parameters: "1 trillion", application: "NLP" }
])

onMounted(() => {
  new DataTable("#pagination-table", {
    searchable: true,
    sortable: true,
    paging: true,
    perPage: 5,
    perPageSelect: [5, 10, 15, 20, 25],
    labels: {
      placeholder: "Search...",
      perPage: "{select} entries per page",
      noRows: "No entries found",
      info: "Showing {start} to {end} of {rows} entries"
    }
  })
})

</script>

<style scoped>
  table {
  width: 100%;
  border-collapse: collapse;
}

thead th {
  padding: 12px;
  background-color: #f3f4f6;
  text-align: left;
}

tbody td {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

tbody tr:hover {
  background-color: #f9fafb;
}
</style>
