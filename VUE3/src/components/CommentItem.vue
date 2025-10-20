<script setup>
import { usePostStore } from '@/stores/postStore'
import BaseButton from './UI/BaseButton.vue'

const props = defineProps({
  comment: Object,
  postId: Number
})

const store = usePostStore()

function handleDelete() {
  store.deleteComment(props.postId, props.comment.id)
}
</script>

<template>
  <div class="comment-item">
    <p>{{ comment.text }}</p>
    <BaseButton variant="danger" @click="handleDelete">Удалить</BaseButton>
  </div>
</template>

<style scoped>
.comment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  background: #f9f9f9;
  border: 1px solid #eee;
  border-radius: 8px;
}
.comment-item p {
  margin-right: 15px;
  font-size: 14px;
}
</style>