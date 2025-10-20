<template>
  <div>
    <h1>My Profile</h1>
    <div v-if="loading" class="loading">Loading profile...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="user" class="profile-card">
      <img :src="user.image" :alt="user.username" class="profile-avatar" />
      <h2>{{ user.firstName }} {{ user.lastName }} ({{ user.username }})</h2>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Phone:</strong> {{ user.phone }}</p>
      <p><strong>Gender:</strong> {{ user.gender }}</p>
      <button @click="logout" class="logout-button">Logout</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProfileView',
  data() {
    return {
      user: null,
      loading: true,
      error: null
    };
  },
  mounted() {
    this.fetchProfile();
  },
  methods: {
    async fetchProfile() {
      this.loading = true;
      const token = localStorage.getItem('token');
      
      if (!token) {
        this.error = 'No token found. Redirecting...';
        this.$router.push({ name: 'login' });
        return;
      }

      try {
        const response = await fetch('https://dummyjson.com/user/me', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
          }
        });
        
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch profile');
        }
        
        this.user = data;

      } catch (err) {
        this.error = err.message;
        if (err.message.includes('token')) {
           localStorage.removeItem('token');
           this.$router.push({ name: 'login' });
        }
      } finally {
        this.loading = false;
      }
    },
    logout() {
      localStorage.removeItem('token');
      this.$router.push({ name: 'login' });
    }
  }
};
</script>

<style scoped>
.loading, .error {
  font-size: 1.2rem;
  text-align: center;
  margin-top: 20px;
}
.error {
  color: red;
}
.profile-card {
  max-width: 500px;
  margin: 20px auto;
  padding: 2rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  text-align: center;
}
.profile-avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
  border: 3px solid #eee;
}
.profile-card h2 {
  margin-bottom: 1rem;
}
.profile-card p {
  font-size: 1.1rem;
  margin: 8px 0;
  color: #555;
}
.logout-button {
  margin-top: 1.5rem;
  padding: 10px 20px;
  font-size: 1rem;
  color: #fff;
  background-color: #e63946;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.logout-button:hover {
  background-color: #c9303d;
}
</style>