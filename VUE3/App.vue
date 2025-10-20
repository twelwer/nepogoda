<script setup>
import AddPostForm from './components/AddPostForm.vue'
import PostList from './components/PostList.vue'
</script>

<template>
  <main class="container">
    <AddPostForm />
    <PostList />
  </main>
</template>

<style scoped>
.container {
  max-width: 800px;
  margin: 30px auto;
  padding: 20px;
}
</style>