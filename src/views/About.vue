<script setup lang="ts"></script>

<template>
  <div class="text-center">
    <h1 class="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center">
      <i class="ri-information-line mr-3"></i>
      关于页面
    </h1>
    <div class="bg-white rounded-lg shadow-md p-6 mb-8 max-w-2xl mx-auto">
      <p class="text-gray-600 mb-4 flex items-center">
        <i class="ri-router-line mr-2 text-blue-500"></i>
        这是使用 Vue Router 创建的关于页面
      </p>
      <p class="text-gray-600 mb-4 flex items-center">
        <i class="ri-paint-brush-line mr-2 text-green-500"></i>
        使用 Tailwind CSS 进行样式设计
      </p>
      <p class="text-gray-600 flex items-center">
        <i class="ri-icon-picker-line mr-2 text-purple-500"></i>
        使用 Remix Icon 添加图标
      </p>
    </div>

    <nav class="flex justify-center items-center space-x-6">
      <router-link to="/" class="flex items-center text-green-500 hover:text-green-600">
        <i class="ri-home-4-line mr-1"></i>
        首页
      </router-link>
      <router-link to="/about" class="flex items-center text-green-500 hover:text-green-600">
        <i class="ri-information-line mr-1"></i>
        关于
      </router-link>
    </nav>
  </div>
</template>
