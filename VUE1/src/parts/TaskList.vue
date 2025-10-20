<template>
  <section>
    <div v-for="task in tasks" :key="task.id" class="task-wrapper">
      <TaskItem 
        @delete="onRemoveRequest" 
        @toggle="onStatusChange" 
        :taskId="task.id" 
        :itemText="task.title" 
        :isDone="task.completed" 
      />
    </div>
  </section>
</template>

<script>
import TaskItem from './TaskItem.vue';

export default {
  name: 'TaskList',
  props: {
    tasks: {
      type: Array,
      required: true
    }
  },
  emits: ['toggle', 'delete'],
  methods: {
    onStatusChange(id) {
      this.$emit('toggle', id);
    },
    onRemoveRequest(id) {
      this.$emit('delete', id);
    }
  },
  components: {
    TaskItem,
  },
};
</script>

<style scoped>
.task-wrapper {
  margin-bottom: 10px;
}
</style>