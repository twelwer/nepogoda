<script setup>
import { ref } from 'vue'
import { usePostStore } from '@/stores/postStore'
import CommentItem from './CommentItem.vue'
import BaseInput from './UI/BaseInput.vue'
import BaseButton from './UI/BaseButton.vue'

const props = defineProps({
  comments: Array,
  postId: Number
})

const store = usePostStore()
const newCommentText = ref('')

function handleAddComment() {
  store.addComment(props.postId, newCommentText.value)
  newCommentText.value = ''
}
</script>

<template>
  <div class="comment-section">
    <form @submit.prevent="handleAddComment" class="add-comment-form">
      <BaseInput 
        v-model="newCommentText"
        placeholder="Новый комментарий..."
      />
      <BaseButton type="submit">Добавить</BaseButton>
    </form>
    <div class="comment-list">
      <CommentItem 
        v-for="comment in comments"
        :key="comment.id"
        :comment="comment"
        :postId="postId"
      />
    </div>
  </div>
</template>

<style scoped>
.comment-section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}
.add-comment-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.comment-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>