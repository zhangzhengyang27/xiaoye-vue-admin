<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import AntIcon from '../components/AntIcon.vue'

const count = ref(0)
const isSpinning = ref(false)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const startSpinning = () => {
  isSpinning.value = true
  setTimeout(() => {
    isSpinning.value = false
  }, 2000)
}
</script>

<template>
  <div class="icon-demo">
    <h1 class="title">图标库对比展示</h1>

    <div class="comparison-container">
      <div class="icon-library">
        <h2 class="library-title">Remix Icons</h2>
        <div class="icon-examples">
          <div class="example-item">
            <AppIcon icon="home-4-line" size="32" />
            <p>线条图标</p>
          </div>
          <div class="example-item">
            <AppIcon icon="home-4-fill" variant="fill" size="32" />
            <p>填充图标</p>
          </div>
          <div class="example-item">
            <AppIcon icon="settings-3-line" size="32" color="blue" />
            <p>自定义颜色</p>
          </div>
          <div class="example-item">
            <AppIcon icon="refresh-line" :size="32" :rotate="180" />
            <p>旋转180度</p>
          </div>
        </div>
      </div>

      <div class="icon-library">
        <h2 class="library-title">Ant Design Icons</h2>
        <div class="icon-examples">
          <div class="example-item">
            <AntIcon icon="HomeOutlined" :size="32" />
            <p>线条图标</p>
          </div>
          <div class="example-item">
            <AntIcon icon="HomeFilled" :size="32" />
            <p>填充图标</p>
          </div>
          <div class="example-item">
            <AntIcon icon="SettingOutlined" :size="32" color="blue" />
            <p>自定义颜色</p>
          </div>
          <div class="example-item">
            <AntIcon icon="ReloadOutlined" :size="32" :spin="isSpinning" />
            <p>{{ isSpinning ? '旋转中' : '静态' }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="interactive-demo">
      <h2 class="demo-title">交互示例</h2>

      <div class="demo-card">
        <h3 class="card-title">计数器</h3>
        <div class="counter">
          <button class="icon-button" @click="increment">
            <AppIcon icon="add-line" size="20" />
          </button>
          <span class="counter-value">{{ count }}</span>
          <button class="icon-button" @click="decrement">
            <AppIcon icon="subtract-line" size="20" />
          </button>
        </div>
      </div>

      <div class="demo-card">
        <h3 class="card-title">加载动画</h3>
        <button class="icon-button" @click="startSpinning">
          <AntIcon icon="LoadingOutlined" :size="20" :spin="isSpinning" />
          <span>{{ isSpinning ? '加载中...' : '开始加载' }}</span>
        </button>
      </div>

      <div class="demo-card">
        <h3 class="card-title">状态指示</h3>
        <div class="status-icons">
          <div class="status-item">
            <AppIcon icon="checkbox-circle-fill" size="20" color="green" />
            <span>成功</span>
          </div>
          <div class="status-item">
            <AppIcon icon="alert-fill" size="20" color="orange" />
            <span>警告</span>
          </div>
          <div class="status-item">
            <AppIcon icon="close-circle-fill" size="20" color="red" />
            <span>错误</span>
          </div>
          <div class="status-item">
            <AppIcon icon="information-fill" size="20" color="blue" />
            <span>信息</span>
          </div>
        </div>
      </div>
    </div>

    <div class="usage-info">
      <h2 class="info-title">使用说明</h2>
      <div class="info-grid">
        <div class="info-card">
          <h3>Remix Icons</h3>
          <p>使用 <code>&lt;AppIcon&gt;</code> 组件，支持 line 和 fill 两种风格</p>
          <pre><code>{{ `<AppIcon icon="home-4-line" size="24" />` }}</code></pre>
        </div>
        <div class="info-card">
          <h3>Ant Design Icons</h3>
          <p>使用 <code>&lt;AntIcon&gt;</code> 组件，支持 spin、twoToneColor 等特性</p>
          <pre><code>{{ `<AntIcon icon="HomeOutlined" :size="24" />` }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.icon-demo {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.title {
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 32px;
  color: #333;
}

.comparison-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 32px;
}

@media (max-width: 768px) {
  .comparison-container {
    grid-template-columns: 1fr;
  }
}

.icon-library {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.library-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  text-align: center;
}

.icon-examples {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.example-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  border: 1px solid #eee;
  border-radius: 8px;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.example-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.example-item p {
  margin-top: 8px;
  font-size: 14px;
  color: #666;
}

.interactive-demo {
  margin-bottom: 32px;
}

.demo-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  text-align: center;
}

.demo-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.card-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #333;
}

.counter {
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.icon-button:hover {
  background: #e0e0e0;
}

.counter-value {
  font-size: 20px;
  font-weight: bold;
  min-width: 40px;
  text-align: center;
}

.status-icons {
  display: flex;
  gap: 24px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.usage-info {
  margin-bottom: 32px;
}

.info-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  text-align: center;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

@media (max-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}

.info-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.info-card h3 {
  font-size: 18px;
  margin-bottom: 16px;
}

.info-card p {
  margin-bottom: 16px;
  color: #666;
}

pre {
  background: #f5f5f5;
  padding: 12px;
  border-radius: 4px;
  overflow-x: auto;
}

code {
  font-family: monospace;
  font-size: 14px;
}
</style>
