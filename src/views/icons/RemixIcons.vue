<script setup lang="ts">
import IconShowcase from '../../components/IconShowcase.vue'
</script>

<template>
  <div class="remix-icons-page">
    <div class="header">
      <h1 class="title">Remix Icons</h1>
      <p class="description">
        Remix Icon 是一套开源的中性风格图标库，包含 2000+ 个图标，适合在 Web 项目中使用。
        提供线条和填充两种风格，支持自定义大小、颜色和方向。
      </p>
    </div>
    <IconShowcase />
  </div>
</template>

<style scoped>
.remix-icons-page {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  margin-bottom: 32px;
  text-align: center;
}

.title {
  font-size: 32px;
  font-weight: bold;
  color: #42b883;
  margin-bottom: 16px;
}

.description {
  font-size: 16px;
  color: #666;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
}
</style>
