<template>
  <div class="home-container">
    <img src="https://vuejs.org/images/logo.png" alt="Logo" class="logo" />
    <h1>Welcome to DummyApp</h1>
    <p>Please log in to see your profile.</p>
    <router-link to="/login" class="login-button">
      Go to Login
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 1rem;
  padding-top: 50px;
}
.logo {
  width: 150px;
  height: 150px;
}
h1 {
  font-size: 2.5rem;
}
p {
  font-size: 1.2rem;
  color: #555;
}
.login-button {
  padding: 10px 25px;
  font-size: 1rem;
  color: #fff;
  background-color: #42b983;
  border: none;
  border-radius: 5px;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.login-button:hover {
  background-color: #36a473;
}
</style>