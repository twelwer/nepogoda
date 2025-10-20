<template>
  <main>
    <NewTaskForm @create="createNewTask"></NewTaskForm>
    <TaskList 
      :tasks="taskList" 
      @delete="removeTask" 
      @toggle="updateTaskStatus"
    ></TaskList>
  </main>
</template>

<script>
import NewTaskForm from './parts/NewTaskForm.vue';
import TaskList from './parts/TaskList.vue';

export default {
  name: 'AppRoot',
  components: {
    NewTaskForm,
    TaskList
  },
  data() {
    return {
      taskList: [
        { id: 1, title: 'Have breakfast', completed: true },
        { id: 2, title: 'Clean cucumbers', completed: false },
        { id: 3, title: 'Wash the cat', completed: true }
      ]
    };
  },
  methods: {
    removeTask(id) {
      this.taskList = this.taskList.filter(task => task.id !== id);
    },
    updateTaskStatus(id) {
      this.taskList = this.taskList.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      );
    },
    createNewTask(title) {
      this.taskList.push({
        id: Date.now(),
        title,
        completed: false
      });
    }
  }
};
</script>

<style scoped>
main {
  padding: 1rem;
}
</style>