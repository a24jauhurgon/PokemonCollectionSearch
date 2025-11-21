<template>
  <header>
    <h1>Col·lecció</h1>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/search">Search</RouterLink>
      <RouterLink to="/favorites">Favorites</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: white;
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

header h1 {
  margin: 0 0 1rem 0;
  text-align: center;
}

nav {
  display: flex;
  gap: 2rem;
  justify-content: center;
}

nav a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background 0.2s;
}

nav a:hover {
  background: #f0f0f0;
}

nav a.router-link-active {
  color: #42b983;
  background: #f0f0f0;
}

main {
  padding: 0;
  padding-top: 120px;
}
</style>