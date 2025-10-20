<script setup>
import { ref } from 'vue'
import { usePostStore } from '@/stores/postStore'
import BaseInput from './UI/BaseInput.vue'
import BaseButton from './UI/BaseButton.vue'

const store = usePostStore()
const newPostTitle = ref('')

function handleAddPost() {
  store.addPost(newPostTitle.value)
  newPostTitle.value = ''
}
</script>

<template>
  <form @submit.prevent="handleAddPost" class="add-post-form">
    <BaseInput 
      v-model="newPostTitle"
      placeholder="Новый пост ..."
    />
    <BaseButton type="submit">Добавить</BaseButton>
  </form>
</template>

<style scoped>
.add-post-form {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
</style>