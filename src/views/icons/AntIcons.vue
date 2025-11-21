<script setup lang="ts">
import AntIconShowcase from '../../components/AntIconShowcase.vue'
</script>

<template>
  <div class="ant-icons-page">
    <div class="header">
      <h1 class="title">Ant Design Icons</h1>
      <p class="description">
        Ant Design Icons 是 Ant Design 的官方图标库，提供了丰富的图标选择，适合在 Vue 项目中使用。
      </p>
    </div>
    <AntIconShowcase />
  </div>
</template>

<style scoped>
.ant-icons-page {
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
  color: #1890ff;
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
