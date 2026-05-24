<script setup lang="ts">
import { onBeforeMount } from 'vue';
import axios from 'axios';

onBeforeMount(async () => {
  const response = await fetch('/user')
  console.log(await response.json())
  axios.get('/user').then(response => {
    console.log(response.data)
  })
})
</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
</template>

<style scoped></style>
