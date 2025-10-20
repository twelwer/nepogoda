<script setup>
import { usePostStore } from '@/stores/postStore'
import { storeToRefs } from 'pinia'
import PostItem from './PostItem.vue'

const store = usePostStore()
const { posts } = storeToRefs(store)
</script>

<template>
  <div class="post-list">
    <PostItem 
      v-for="post in posts"
      :key="post.id"
      :post="post"
    />
  </div>
</template>

<style scoped>
.post-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>