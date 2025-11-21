<script setup lang="ts"></script>

<template>
  <div class="text-center py-12 px-5">
    <h1 class="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center">
      <i class="ri-error-warning-line mr-3 text-red-500"></i>
      404 - 页面未找到
    </h1>
    <div class="bg-white rounded-lg shadow-md p-6 mb-8 max-w-md mx-auto">
      <p class="text-gray-600 flex items-center justify-center mb-4">
        <i class="ri-emotion-sad-line mr-2 text-orange-500 text-xl"></i>
        抱歉，您访问的页面不存在
      </p>
      <p class="text-gray-500 text-sm flex items-center justify-center">
        <i class="ri-links-line mr-2"></i>
        请检查您输入的网址是否正确
      </p>
    </div>
    <router-link
      to="/"
      class="inline-flex items-center px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
    >
      <i class="ri-arrow-left-line mr-2"></i>
      返回首页
    </router-link>
  </div>
</template>
