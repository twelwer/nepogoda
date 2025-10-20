<script setup>
defineProps(['modelValue', 'placeholder'])
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input 
    :value="modelValue" 
    @input="emit('update:modelValue', $event.target.value)"
    :placeholder="placeholder"
    class="base-input"
  />
</template>

<style scoped>
.base-input {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
}
.base-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 5px rgba(59,130,246,0.3);
}
</style>