<script setup lang="ts">
// 这里可以放置全局逻辑
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm border-b border-gray-200">
      <nav class="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center space-x-4">
          <a href="https://vite.dev" target="_blank" class="block">
            <img
              src="/vite.svg"
              class="h-12 p-2 transition-all duration-300 hover:drop-shadow-[0_0_12px_#646cffaa]"
              alt="Vite logo"
            />
          </a>
          <a href="https://vuejs.org/" target="_blank" class="block">
            <img
              src="./assets/vue.svg"
              class="h-12 p-2 transition-all duration-300 hover:drop-shadow-[0_0_12px_#42b883aa]"
              alt="Vue logo"
            />
          </a>
        </div>
        <div class="flex items-center space-x-6">
          <router-link
            to="/"
            class="flex items-center space-x-2 font-bold text-gray-700 hover:text-green-500 transition-colors"
          >
            <i class="ri-home-4-line"></i>
            <span>首页</span>
          </router-link>
          <router-link
            to="/about"
            class="flex items-center space-x-2 font-bold text-gray-700 hover:text-green-500 transition-colors"
          >
            <i class="ri-information-line"></i>
            <span>关于</span>
          </router-link>
        </div>
      </nav>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <RouterView />
    </main>
  </div>
</template>

<style>
.router-link-exact-active {
  color: rgb(34 197 94);
}
</style>
