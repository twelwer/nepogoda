<script setup>
import { ref } from 'vue'
import { usePostStore } from '@/stores/postStore'
import BaseButton from './UI/BaseButton.vue'
import CommentList from './CommentList.vue'
import EditPostModal from './EditPostModal.vue'

const props = defineProps({
  post: Object
})

const store = usePostStore()
const isShowComments = ref(false)
const isEditing = ref(false)

function handleDelete() {
  store.deletePost(props.post.id)
}

function handleSaveEdit(newTitle) {
  store.updatePost(props.post.id, newTitle)
  isEditing.value = false
}
</script>

<template>
  <article class="post-item">
    <p class="post-title">{{ post.title }}</p>
    <div class="post-actions">
      <BaseButton 
        variant="secondary"
        @click="isShowComments = !isShowComments">
        {{ isShowComments ? 'Спрятать' : 'Комментарии' }}
      </BaseButton>
      <span class="comment-count">
        Количество комментариев - {{ post.comments.length }}
      </span>
      <BaseButton variant="primary" @click="isEditing = true">Изменить</BaseButton>
      <BaseButton variant="danger" @click="handleDelete">Удалить</BaseButton>
    </div>
    
    <CommentList 
      v-if="isShowComments" 
      :comments="post.comments"
      :postId="post.id" 
    />
  </article>
  
  <EditPostModal 
    v-if="isEditing"
    :currentTitle="post.title"
    @close="isEditing = false"
    @save="handleSaveEdit"
  />
</template>

<style scoped>
.post-item {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.post-title {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
  color: #333;
}
.post-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.comment-count {
  font-size: 14px;
  color: #555;
  margin-right: auto;
  padding-left: 10px;
}
</style>