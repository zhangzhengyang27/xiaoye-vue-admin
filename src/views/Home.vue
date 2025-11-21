<script setup lang="ts">
import { useCounterStore } from '../stores/counter'

const counterStore = useCounterStore()
</script>

<template>
  <div class="text-center">
    <h1 class="text-3xl font-bold text-gray-800 mb-8 flex items-center justify-center">
      <i class="ri-home-heart-line mr-3"></i>
      首页
    </h1>

    <div class="bg-white rounded-lg shadow-md p-6 mb-8 max-w-md mx-auto">
      <h2 class="text-xl font-semibold text-gray-700 mb-4 flex items-center justify-center">
        <i class="ri-database-2-line mr-2"></i>
        Pinia 状态管理示例
      </h2>
      <div class="space-y-2 mb-6">
        <p class="text-gray-600 flex items-center justify-center">
          <i class="ri-numbers-line mr-2"></i>
          当前计数: <span class="font-bold text-blue-600">{{ counterStore.count }}</span>
        </p>
        <p class="text-gray-600 flex items-center justify-center">
          <i class="ri-calculator-line mr-2"></i>
          双倍计数: <span class="font-bold text-green-600">{{ counterStore.doubleCount }}</span>
        </p>
      </div>
      <div class="flex justify-center space-x-4">
        <button
          class="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          @click="counterStore.increment"
        >
          <i class="ri-add-line mr-1"></i>
          增加
        </button>
        <button
          class="flex items-center px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          @click="counterStore.decrement"
        >
          <i class="ri-subtract-line mr-1"></i>
          减少
        </button>
        <button
          class="flex items-center px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
          @click="counterStore.reset"
        >
          <i class="ri-refresh-line mr-1"></i>
          重置
        </button>
      </div>
    </div>

    <nav class="mt-8 flex justify-center items-center space-x-6">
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
