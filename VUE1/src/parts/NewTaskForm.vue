<template>
  <section class="new-task-entry">
    <input 
      type="text" 
      @keydown.enter="submitTask" 
      v-model="inputText" 
      placeholder="Enter a new todo"
    />
  </section>
</template>

<script>
export default {
  name: 'NewTaskForm',
  data() {
    return {
      inputText: ''
    };
  },
  methods: {
    submitTask() {
      console.log(this.inputText);
      this.$emit('create', this.inputText);
      this.inputText = '';
    }
  }
};
</script>

<style scoped>
.new-task-entry input {
  width: 100%;
  padding: 8px;
  font-size: 1rem;
}
</style>