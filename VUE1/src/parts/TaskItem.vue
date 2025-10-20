<template>
  <article 
    class="task-card" 
    @click="doRemove" 
    @dblclick="doChange" 
    :class="{ finished: isDone }"
  >
    <h2>{{ itemText }}</h2>
  </article>
</template>

<script>
export default {
  name: 'TaskItem',
  props: {
    itemText: String,
    isDone: Boolean,
    taskId: [String, Number]
  },
  emits: ['toggle', 'delete'],
  methods: {
    doChange() {
      this.$emit('toggle', this.taskId);
    },
    doRemove() {
      this.$emit('delete', this.taskId);
    }
  }
};
</script>

<style scoped>
.finished {
  background-color: green;
}
.task-card {
  background-color: red;
}
</style>