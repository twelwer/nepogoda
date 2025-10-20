<script setup>
import { ref } from 'vue'
import BaseModal from './UI/BaseModal.vue'
import BaseButton from './UI/BaseButton.vue'

const props = defineProps({
  currentTitle: String
})
const emit = defineEmits(['close', 'save'])

const editText = ref(props.currentTitle)

function save() {
  emit('save', editText.value)
}
</script>

<template>
  <BaseModal @close="$emit('close')">
    <div class="edit-modal">
      <h3>Редактировать пост</h3>
      <textarea v-model="editText" rows="5"></textarea>
      <div class="modal-actions">
        <BaseButton variant="primary" @click="save">Подтвердить</BaseButton>
        <BaseButton variant="danger" @click="$emit('close')">Закрыть</BaseButton>
      </div>
    </div>
  </template>
  <style scoped>
  .edit-modal {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  h3 {
    text-align: center;
  }
  textarea {
    width: 100%;
    padding: 10px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 8px;
    line-height: 1.5;
  }
  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }
  </style>