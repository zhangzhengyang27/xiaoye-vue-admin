<script setup lang="ts">
// 这里可以放置全局逻辑
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
      <nav class="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center space-x-4">
          <router-link to="/" class="flex items-center space-x-2 font-bold text-xl text-gray-800">
            <i class="ri-dashboard-line text-green-500"></i>
            <span>管理后台</span>
          </router-link>
        </div>
        <div class="flex items-center space-x-6">
          <router-link
            to="/"
            class="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
          >
            <i class="ri-home-4-line"></i>
            <span>首页</span>
          </router-link>
          <router-link
            to="/about"
            class="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
          >
            <i class="ri-information-line"></i>
            <span>关于</span>
          </router-link>
          <router-link
            to="/antd"
            class="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
          >
            <i class="ri-layout-grid-line"></i>
            <span>组件</span>
          </router-link>
          <div class="relative group">
            <button
              class="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
            >
              <i class="ri-icon-picker-line"></i>
              <span>图标库</span>
              <i class="ri-arrow-down-s-line text-xs"></i>
            </button>
            <div
              class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20"
            >
              <router-link
                to="/icons/remix"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-t-md"
              >
                <i class="ri-remixicon-line mr-2"></i>
                Remix Icons
              </router-link>
              <router-link
                to="/icons/ant"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-b-md"
              >
                <i class="ri-ant-design-line mr-2"></i>
                Ant Design Icons
              </router-link>
            </div>
          </div>
        </div>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
.router-link-exact-active {
  color: rgb(34 197 94);
}
</style>
