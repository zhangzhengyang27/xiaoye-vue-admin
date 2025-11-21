<script setup lang="ts">
import { ref, computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { iconSets, type IconSetName } from '../constants/icons'

const searchQuery = ref('')
const selectedSet = ref<string | null>(null)

const filteredIcons = computed(() => {
  let icons: string[] = []

  if (selectedSet.value) {
    const selected = iconSets[selectedSet.value as IconSetName] || []
    icons = [...selected]
  } else {
    // 如果没有选择集合，显示所有图标
    Object.values(iconSets).forEach((set) => {
      icons.push(...set)
    })
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    return icons.filter((icon) => icon.toLowerCase().includes(query))
  }

  return icons
})

const copyToClipboard = async (icon: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(icon)
    alert(`已复制: ${icon}`)
  } catch (err) {
    console.error('复制失败:', err)
  }
}
</script>

<template>
  <div class="icon-showcase">
    <div class="header">
      <h1 class="title">Icon 图标展示</h1>
      <div class="controls">
        <div class="search-box">
          <AppIcon icon="ri-search-line" class="search-icon" />
          <input v-model="searchQuery" type="text" placeholder="搜索图标..." class="search-input" />
        </div>
        <div class="filter-buttons">
          <button
            :class="['filter-btn', { active: selectedSet === null }]"
            @click="selectedSet = null"
          >
            全部
          </button>
          <button
            v-for="setName in Object.keys(iconSets)"
            :key="setName"
            :class="['filter-btn', { active: selectedSet === setName }]"
            @click="selectedSet = selectedSet === setName ? null : setName"
          >
            {{ setName }}
          </button>
        </div>
      </div>
    </div>

    <div class="icon-grid">
      <div
        v-for="icon in filteredIcons"
        :key="icon"
        class="icon-item"
        :title="`点击复制: ${icon}`"
        @click="copyToClipboard(icon)"
      >
        <div class="icon-wrapper">
          <AppIcon :icon="icon" :size="32" />
        </div>
        <div class="icon-name">{{ icon }}</div>
      </div>
    </div>

    <div v-if="filteredIcons.length === 0" class="empty-state">
      <AppIcon icon="ri-search-line" :size="48" />
      <p>未找到匹配的图标</p>
    </div>
  </div>
</template>

<style scoped>
.icon-showcase {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
  background: #f5f5f5;
  min-height: 100vh;
}

.header {
  margin-bottom: 32px;
}

.title {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 24px;
  color: #333;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.search-box {
  position: relative;
  max-width: 400px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 12px 12px 12px 40px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #4a90e2;
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  padding: 8px 16px;
  border: 2px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.filter-btn:hover {
  border-color: #4a90e2;
  color: #4a90e2;
}

.filter-btn.active {
  background: #4a90e2;
  color: white;
  border-color: #4a90e2;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
}

.icon-item {
  background: white;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.icon-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #4a90e2;
}

.icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: #f9f9f9;
  border-radius: 8px;
}

.icon-name {
  font-size: 11px;
  color: #666;
  text-align: center;
  word-break: break-all;
  line-height: 1.4;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #999;
}

.empty-state p {
  margin-top: 16px;
  font-size: 18px;
}
</style>
