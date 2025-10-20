<template>
  <div id="layout">
    <header>
      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/users">Users</router-link>
        <router-link to="/profile">Profile</router-link>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style scoped>
#layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
header {
  background-color: #fff;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid #eaeaea;
}
nav {
  display: flex;
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}
nav a {
  text-decoration: none;
  color: #333;
  font-weight: 600;
  font-size: 1rem;
}
nav a.router-link-exact-active {
  color: #42b983;
}
main {
  flex-grow: 1;
  padding: 2rem;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}
</style>