<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import * as antIcons from '@ant-design/icons-vue'

interface Props {
  icon: string
  size?: number | string
  color?: string
  rotate?: number
  spin?: boolean
  twoToneColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 16,
  color: undefined,
  rotate: 0,
  spin: false,
  twoToneColor: undefined,
})

const attrs = useAttrs()

// 获取 Ant Design 图标组件
const antIconComponent = computed(() => {
  // 尝试从 antIcons 中获取对应的图标组件
  const iconName = props.icon
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const iconComponent = (antIcons as any)[iconName]

  return iconComponent || null
})

// 合并传入的 class
const mergedClass = computed(() => {
  const classes = []
  if (attrs.class) {
    if (typeof attrs.class === 'string') {
      classes.push(attrs.class)
    } else if (Array.isArray(attrs.class)) {
      classes.push(...attrs.class)
    }
  }
  return classes.join(' ')
})

// 图标样式
const iconStyle = computed(() => {
  const style: Record<string, string> = {
    fontSize: typeof props.size === 'number' ? `${props.size}px` : props.size,
  }

  if (props.color) {
    style.color = props.color
  }

  if (props.rotate !== 0) {
    style.transform = `rotate(${props.rotate}deg)`
  }

  return style
})
</script>

<template>
  <component
    :is="antIconComponent"
    v-if="antIconComponent"
    :class="mergedClass"
    :style="iconStyle"
    :spin="spin"
    :two-tone-color="twoToneColor"
  />
  <span v-else class="ant-icon-not-found"> 图标 "{{ icon }}" 不存在 </span>
</template>

<style scoped>
.ant-icon-not-found {
  color: #ff4d4f;
  font-size: 12px;
}
</style>
