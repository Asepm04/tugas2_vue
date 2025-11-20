<template>

  <div>
    <!-- Header -->
    <header>
      <div class="logo">UT Materials</div>
      <nav class="menu">
        <a href="#">Tracking</a>
        <a href="#">Stok</a>
      </nav>
    </header>
    </div>
      <router-view></router-view>
</template>

<style>
body {
  margin: 0;
  font-family: 'Poppins', sans-serif;
  background: #f0f4f8;
  color: #333;
}

header {
  background: #005bb5;
  color: white;
  padding: 16px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}

.logo {
  font-size: 24px;
  font-weight: 700;
}

.menu a {
  color: white;
  text-decoration: none;
  margin-left: 25px;
  font-weight: 500;
  transition: all 0.3s;
}

.menu a:hover {
  color: #ffd700;
}
</style>
   