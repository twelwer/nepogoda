<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary'
  }
})
</script>

<template>
  <button :class="['btn', variant]">
    <slot></slot>
  </button>
</template>

<style scoped>
.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  white-space: nowrap;
}
.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
.primary {
  background-color: #3b82f6;
  color: white;
}
.danger {
  background-color: #ec4899;
  color: white;
}
.secondary {
  background-color: #a78bfa;
  color: white;
}
</style>